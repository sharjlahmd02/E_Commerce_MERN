import React, { useState } from "react";
import { Lock, Shield, Smartphone, AlertCircle } from "lucide-react";
import { assets } from "../assets/assets";

function EasyPaisaPay() {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      alert("Payment initiated! Please check your EasyPaisa app to confirm.");
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4 md:p-8">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl overflow-hidden">
        {/* Header with gradient */}
        <div className="bg-gradient-to-r from-green-600 to-emerald-600 px-6 py-8">
          <div className="flex items-center justify-center">
           <img className="w-[80%]" src={assets.easypaisa_icon_white} alt="" />
          </div>
        </div>

        <div className="px-6 py-8">
          {/* Order Summary */}
          <div className="mb-8">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">
              Order Summary
            </h2>
            <div className="bg-gray-50 rounded-xl p-5 border border-gray-200">
              <div className="flex justify-between items-center mb-3">
                <span className="text-gray-600">Amount</span>
                <span className="text-2xl font-bold text-gray-900">
                  Rs. 2,500
                </span>
              </div>
              <div className="flex items-center text-sm text-gray-500">
                <Lock className="w-4 h-4 mr-2" />
                <span>Secured by EasyPaisa</span>
              </div>
            </div>
          </div>

          {/* Payment Form */}
          <form onSubmit={handleSubmit}>
            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center">
                <Smartphone className="w-4 h-4 mr-2" />
                EasyPaisa Mobile Number
              </label>
              <div className="relative">
                <input
                  type="tel"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  placeholder="03XX XXXXXXX"
                  required
                  pattern="03[0-9]{9}"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3.5 pl-12 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                />
                <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">
                  +92
                </div>
              </div>
              <p className="text-xs text-gray-500 mt-2 flex items-center">
                <AlertCircle className="w-3 h-3 mr-1" />
                Enter your registered EasyPaisa mobile number
              </p>
            </div>

            {/* Terms */}
            <div className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-100">
              <p className="text-sm text-gray-600">
                By proceeding, you agree to our{" "}
                <a href="#" className="text-green-600 font-medium hover:underline">
                  Terms of Service
                </a>{" "}
                and{" "}
                <a href="#" className="text-green-600 font-medium hover:underline">
                  Privacy Policy
                </a>
                .
              </p>
            </div>

            {/* Pay Button */}
            <button
              type="submit"
              disabled={isLoading}
              className={`w-full ${
                isLoading
                  ? "bg-green-400 cursor-not-allowed"
                  : "bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
              } text-white py-3.5 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:shadow-lg active:scale-95`}
            >
              {isLoading ? (
                <div className="flex items-center justify-center">
                  <div className="w-5 h-5 border-t-2 border-white rounded-full animate-spin mr-3"></div>
                  Processing...
                </div>
              ) : (
                "Pay Now"
              )}
            </button>
          </form>

          {/* Footer */}
          <p className="text-xs text-gray-400 text-center mt-6">
            All payments are encrypted and processed through EasyPaisa secure servers
          </p>
        </div>
      </div>
    </div>
  );
}

export default EasyPaisaPay;