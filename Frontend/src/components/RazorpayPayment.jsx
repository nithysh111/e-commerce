import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  createOrder,
  verifyRazorpayPayment,
  setPaymentProcessing,
} from "@/store/slices/orderSlice";
import { clearCart } from "@/store/slices/cartSlice";
import { useToast } from "@/hooks/use-toast";

const RazorpayPayment = ({
  orderData,
  amount,
  onSuccess,
  onError,
  children,
}) => {
  const dispatch = useDispatch();
  const { toast } = useToast();
  const { user } = useSelector((state) => state.auth);
  const { isLoading, isPaymentProcessing } = useSelector(
    (state) => state.order
  );
  const navigate = useNavigate();

  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handlePayment = async () => {
    // ✅ Prevent duplicate clicks
    if (isPaymentProcessing || isLoading) {
      console.log("Payment already processing...");
      return;
    }

    try {
      dispatch(setPaymentProcessing(true));

      // ✅ Load Razorpay
      const scriptLoaded = await loadRazorpayScript();
      if (!scriptLoaded) {
        toast({
          title: "Payment failed",
          description: "Unable to load payment gateway",
          variant: "destructive",
        });
        dispatch(setPaymentProcessing(false));
        return;
      }

      // ✅ Validate order data
      if (!orderData) {
        toast({
          title: "Invalid Order Data",
          description: "Please check your cart and try again",
          variant: "destructive",
        });
        dispatch(setPaymentProcessing(false));
        return;
      }

      const orderPayload = {
        ...orderData,
        paymentMethod: "Razorpay",
        paymentStatus: "pending",
        totalAmount: amount,
      };

      console.log("CREATING ORDER:", orderPayload);

      const orderResponse = await dispatch(createOrder(orderPayload));

      if (orderResponse.error) {
        toast({
          title: "Order creation failed",
          description: orderResponse.error.message,
          variant: "destructive",
        });
        dispatch(setPaymentProcessing(false));
        return;
      }

      const {
        orderId,
        razorpayOrderId,
        amount: razorpayAmount,
        currency,
      } = orderResponse.payload;

      if (!orderId || !razorpayOrderId) {
        toast({
          title: "Order creation failed",
          description: "Invalid payment order",
          variant: "destructive",
        });
        dispatch(setPaymentProcessing(false));
        return;
      }

      const options = {
        key:import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: razorpayAmount,
        currency: currency || "INR",
        name: "MERN Ecommerce",
        description: "Purchase from MERN Ecommerce",
        order_id: razorpayOrderId,

        handler: async function (response) {
          try {
            console.log("Payment Success:", response);

            // ✅ Verify payment on backend to update order status
            const verificationData = {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              orderId: orderId,
            };

            const verifyResult = await dispatch(
              verifyRazorpayPayment(verificationData)
            );

            if (verifyResult.error) {
              console.error("Payment verification failed:", verifyResult.error);
              toast({
                title: "Payment verification failed",
                description: verifyResult.error.message,
                variant: "destructive",
              });
              dispatch(setPaymentProcessing(false));
              onError?.();
              return;
            }

            // ✅ Clear cart and show success
            dispatch(clearCart());
            
            // ✅ Reset state and callbacks
            dispatch(setPaymentProcessing(false));
            onSuccess?.();
            
            // ✅ Force redirect to account page
            window.location.href = "/shop/account";
          } catch (error) {
            console.error("Payment verification error:", error);
            toast({
              title: "Payment verification failed",
              description: error.message,
              variant: "destructive",
            });
            dispatch(setPaymentProcessing(false));
            onError?.();
          }
        },

        modal: {
          ondismiss: function () {
            toast({
              title: "Payment cancelled",
              description: "You cancelled the payment",
              variant: "destructive",
            });

            dispatch(setPaymentProcessing(false));
            onError?.();
          },

          escape: function () {
            dispatch(setPaymentProcessing(false));
            onError?.();
          },
        },

        prefill: {
          name: user?.name || "",
          email: user?.email || "",
          contact: orderData?.addressInfo?.phone || "",
        },

        theme: {
          color: "#10b981",
        },
      };

      const razorpay = new window.Razorpay(options);
      razorpay.open();
    } catch (error) {
      console.error("Payment error:", error);

      toast({
        title: "Payment failed",
        description: error.message,
        variant: "destructive",
      });

      dispatch(setPaymentProcessing(false));
      onError?.();
    }
  };

  return (
    <div
      onClick={handlePayment}
      style={{
        cursor:
          isPaymentProcessing || isLoading ? "not-allowed" : "pointer",
        pointerEvents: isPaymentProcessing ? "none" : "auto",
      }}
    >
      {children}
    </div>
  );
};

export default RazorpayPayment;