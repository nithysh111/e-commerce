import { Outlet } from "react-router-dom";
import logo from "/react.svg";

function AuthLayout() {
  return (
    <div className="flex min-h-screen w-full">
      <div className="hidden lg:flex items-center justify-center bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 w-1/2 px-12 relative overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-20 h-20 bg-white/10 rounded-full blur-xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-32 h-32 bg-white/5 rounded-full blur-2xl animate-pulse delay-75"></div>
          <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-white/8 rounded-full blur-2xl animate-pulse delay-150"></div>
        </div>
        
        <div className="max-w-md space-y-8 text-center text-primary-foreground relative z-10">
          {/* Logo */}
          <div className="flex items-center justify-center mb-6">
            <img 
              src={logo} 
              className="w-20 h-20 rounded-full shadow-2xl hover:scale-110 transition-transform duration-300 cursor-pointer" 
              alt="ShopNest Logo" 
            />
          </div>
          
          {/* Main Heading */}
          <h1 className="text-4xl font-extrabold text-white tracking-tight mb-4">
            Welcome to ShopNest
          </h1>
          
          {/* Slogan */}
          <p className="text-lg text-white/80 font-light italic">
            "Where Shopping Meets Excellence"
          </p>
          
          {/* Additional Quote */}
          <div className="mt-8 p-4 bg-white/10 rounded-lg backdrop-blur-sm">
            <p className="text-sm text-white/90">
              Discover amazing products at unbeatable prices
            </p>
          </div>
        </div>
      </div>
      <div className="flex flex-1 items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 px-4 py-12 sm:px-6 lg:px-8">
        {/* Renders the matching child route of a parent route */}
        <Outlet />
      </div>
    </div>
  );
}

export default AuthLayout;
