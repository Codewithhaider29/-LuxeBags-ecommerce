import React from "react";

const PrivacyPolicy = () => {
  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold mb-6">Privacy Policy</h1>
      <p className="text-gray-600 mb-4">
        Your privacy is important to us. This policy explains how we collect, use, and protect your personal data.
      </p>

      <h2 className="text-2xl font-semibold mt-6 mb-2">1. Information We Collect</h2>
      <p className="text-gray-600">
        We collect personal information such as name, email, and payment details when you make a purchase.
      </p>

      <h2 className="text-2xl font-semibold mt-6 mb-2">2. How We Use Your Data</h2>
      <p className="text-gray-600">
        We use your data to process orders, improve our services, and communicate with you about promotions.
      </p>

      <h2 className="text-2xl font-semibold mt-6 mb-2">3. Security</h2>
      <p className="text-gray-600">
        We take necessary security measures to protect your personal data, but we cannot guarantee 100% security.
      </p>
    </div>
  );
};

export default PrivacyPolicy;
