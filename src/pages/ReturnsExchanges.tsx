import React from "react";

const ReturnsExchanges = () => {
  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold mb-6">Returns & Exchanges</h1>
      <p className="text-gray-600 mb-4">
        If you're not satisfied with your purchase, we offer easy returns and exchanges.
      </p>

      <h2 className="text-2xl font-semibold mt-6 mb-2">1. Return Policy</h2>
      <p className="text-gray-600">
        You can return items within 30 days of purchase, provided they are unused and in original packaging.
      </p>

      <h2 className="text-2xl font-semibold mt-6 mb-2">2. Exchange Policy</h2>
      <p className="text-gray-600">
        If you want to exchange an item, contact our support team. Exchanges are subject to stock availability.
      </p>

      <h2 className="text-2xl font-semibold mt-6 mb-2">3. Refunds</h2>
      <p className="text-gray-600">
        Refunds will be processed within 7 business days after the returned product is received.
      </p>
    </div>
  );
};

export default ReturnsExchanges;
