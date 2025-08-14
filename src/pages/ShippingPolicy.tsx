import React from "react";

const ShippingPolicy = () => {
  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold mb-6">Shipping Policy</h1>
      <p className="text-gray-600 mb-4">
        We strive to deliver your order quickly and efficiently. Here are our shipping details.
      </p>

      <h2 className="text-2xl font-semibold mt-6 mb-2">1. Shipping Time</h2>
      <p className="text-gray-600">
        Orders are processed within 1-2 business days. Standard shipping takes 5-7 business days.
      </p>

      <h2 className="text-2xl font-semibold mt-6 mb-2">2. Shipping Costs</h2>
      <p className="text-gray-600">
        Shipping charges vary based on location and order size. Free shipping is available on orders above $100.
      </p>

      <h2 className="text-2xl font-semibold mt-6 mb-2">3. International Shipping</h2>
      <p className="text-gray-600">
        We currently ship to select international locations. Additional duties and taxes may apply.
      </p>
    </div>
  );
};

export default ShippingPolicy;
