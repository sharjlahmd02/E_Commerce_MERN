import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Cart from "./pages/Cart";
import Collection from "./pages/Collection";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Orders from "./pages/Orders";
import Placeorder from "./pages/Placeorder";
import Products from "./pages/Products";
import Navigation from "./components/Navigation";
import Footer from "./components/Footer";
import SearchBar from "./components/SearchBar";
import VerifyPayment from "./pages/VerifyPayment"
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import EasyPaisaPay from "./pages/EasyPaisaPay";

function App() {
  return (
    <div className="px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw]">
      {/* Toast Messages like FLutter */}
      <ToastContainer />

      {/* Navbar */}
      <Navigation />

      {/* Search Bar */}
      <SearchBar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/collection" element={<Collection />} />
        <Route path="/contact" element={<Contact />} />
        {/* <Route
          path="/login"
          element={
            <ProtectedAuthRoute>
              <Login />
            </ProtectedAuthRoute>
          }
        /> */}
        <Route path="/login/:mode" element={<Login />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/place-order" element={<Placeorder />} />
        <Route path="/verify" element={<VerifyPayment/>} />
        <Route path="/easypaisa" element={<EasyPaisaPay/>} />
        <Route path="/products/:productId" element={<Products />} />
      </Routes>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
