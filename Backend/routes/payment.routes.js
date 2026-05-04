import express from "express";
import { createRazorpayOrder, verifyRazorpayPayment } from "../utils/razorpay.js";
import Order from "../modals/order.modal.js";
import Product from "../modals/product.modal.js";
import Cart from "../modals/cart.modal.js";
import memoryCache from "../utils/nodeCache.js";

const router = express.Router();

// Create Razorpay order
router.post("/create-order", async (req, res) => {
  try {
    const { amount } = req.body;

    if (!amount || amount <= 0) {
      return res.status(400).json({
        success: false,
        message: "Valid amount is required",
      });
    }

    const order = await createRazorpayOrder(amount);

    res.status(200).json({
      success: true,
      order: {
        id: order.id,
        currency: order.currency,
        amount: order.amount,
      },
      message: "Razorpay order created successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// Verify Razorpay payment
router.post("/verify", async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, orderId } = req.body;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return res.status(400).json({
        success: false,
        message: "All payment details are required",
      });
    }

    const isVerified = verifyRazorpayPayment(
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature
    );

    if (!isVerified) {
      return res.status(400).json({
        success: false,
        message: "Payment verification failed",
      });
    }

    // Update order status in database
    const order = await Order.findById(orderId);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    // Update order with Razorpay details
    order.razorpayOrderId = razorpay_order_id;
    order.razorpayPaymentId = razorpay_payment_id;
    order.razorpaySignature = razorpay_signature;
    order.paymentStatus = "paid";
    order.orderStatus = "confirmed";
    order.isPaid = true;
    order.orderUpdateDate = new Date();

    // Update stock and delete cart
    order.cartItems.forEach(async (item) => {
      const product = await Product.findById(item.productId);
      if (product) {
        if (product.totalStock < item.quantity) {
          return res.status(400).json({
            success: false,
            message: `Out of Stock for ${product.title}`,
          });
        }
        product.totalStock -= item.quantity;
        product.sales += item.quantity;
        await product.save();
        memoryCache.flushAll();
      }
    });

    await Cart.findByIdAndDelete(order.cartId);
    memoryCache.del(`cart-${order.userId}`);
    memoryCache.del(`orders-${order.userId}`);
    memoryCache.del("orders");

    await order.save();

    res.status(200).json({
      success: true,
      message: "Payment verified and order confirmed",
      order,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

export default router;
