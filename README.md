# ShopNest - MERN Ecommerce Platform 🛒

A **full-stack** eCommerce application built using the **MERN stack (MongoDB, Express.js, React, Node.js)** with modern UI, state management, caching, and Razorpay payment integration.

## 🚀 Features

✅ **Shadcn UI** - Modern, customizable component library for a sleek design  
✅ **Redux Toolkit** - Efficient state management for cart, authentication, and more  
✅ **Node Cache** - Caching mechanism to improve performance  
✅ **Faker.js** - Generates fake product data for testing  
✅ **Web3Forms** - Contact form with email functionality  
✅ **Cloudinary** - Cloud-based image upload and management  
✅ **Razorpay** - Secure online payment gateway integration

---

## 🛠️ Tech Stack

| Frontend     | Backend | Database   | Others        |
| ------------ | ------- | ---------- | ------------- |
| React.js     | Node.js | MongoDB    | Redux Toolkit |
| Shadcn UI    | Express | Mongoose   | Node Cache    |
| React Router | JWT     | Cloudinary | Razorpay API    |

---

## 📸 Screenshots

### 🏠 Homepage
![Homepage](screenshots/Homepage.png)

### 🛍️ Products Page  
![Products Page](screenshots/Prouductspage.png)

### 🛒 Shopping Cart
![Shopping Cart](screenshots/Cart.png)

### 💳 Checkout Page
![Checkout Page](screenshots/Checkout.png)

### ⚙️ Admin Panel
![Admin Panel](screenshots/Adminpanel.png)

---

## 🏗️ Installation

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/nithysh111/e-commerce.git
cd e-commerce
```

### 2️⃣ Install Dependencies

#### 📌 Backend

```bash
npm install
```

#### 📌 Frontend

```bash
cd frontend
npm install
```

---

## 🚀 Usage

### ▶ Start Backend Server

```bash
npm run start
```

### ▶ Start Frontend Server

```bash
npm run dev
```

---

## � Deployment

### 🌐 Live Application

**ShopNest is live at:** [ShopNest-Ecommerce]()

### 📦 Build for Production

```bash
npm run build
```

### 🚀 Start Production Server

```bash
npm start
```

**📝 Deployment Notes:**
- Build command creates optimized production build in `Frontend/dist`
- Production server serves both backend API and static frontend files
- Environment variables must be configured in deployment platform

---

## �🔑 Environment Variables

### 1️⃣ Root Environment Variables

Create a `.env` file in the **root** directory and add the following:

```plaintext
PORT = 5000
MONGO_URI = /* Your MongoDB URL */
CLIENT_URL = http://localhost:5500
JWT_SECRET = /* Your Jwt_Secret_Key */

# * Cloudinary
CLOUDINARY_CLOUD_NAME = /* */
CLOUDINARY_API_KEY = /* */
CLOUDINARY_API_SECRET = /* */

# * Razorpay
RAZORPAY_KEY_ID = /* your_test_key */
RAZORPAY_KEY_SECRET = /* your_test_secret */
```

### 2️⃣ Frontend Environment Variables

Create a `.env` file in the **Frontend** directory and add the following:

```plaintext
# * Web3Forms
VITE_WEB3FORMS_ACCESS_TOKEN = your_web3forms_access_token

# * Razorpay
VITE_RAZORPAY_KEY_ID = your_razorpay_key_id
```

**📝 Note:** Frontend environment variables must be prefixed with `VITE_` to be accessible in Vite applications.

---

## 🔗 Integrations

✅ **Shadcn UI** → [Component Library](https://ui.shadcn.com/)  
✅ **Redux Toolkit** → [State Management](https://redux-toolkit.js.org/)  
✅ **Node Cache** → [Caching](https://www.npmjs.com/package/node-cache)  
✅ **Faker.js** → [Data Generator](https://fakerjs.dev/)  
✅ **Web3Forms** → [Send Email](https://web3forms.com/)  
✅ **Cloudinary** → [Image Upload](https://console.cloudinary.com/)  
✅ **Razorpay** → [Payment Gateway](https://razorpay.com/)

---

## 💳 Payment Integration

This project uses Razorpay for secure payments. The integration includes:

- **Order Creation**: Dynamic order generation with real-time pricing
- **Payment Verification**: Secure signature validation using crypto
- **Stock Management**: Automatic inventory updates on successful payments
- **Error Handling**: Comprehensive error handling for payment failures

---

## License

This project is licensed under the **MIT License**.

---

## Author

[NITHISH KUMAR S]( https://github.com/nithysh111 )
💙 If you like this project, give it a ⭐ on GitHub! 🚀
