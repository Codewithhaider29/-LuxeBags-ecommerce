import React from "react";

const TermsOfService = () => {
  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold mb-6">Terms of Service</h1>
      <p className="text-gray-600 mb-4">
        Welcome to LuxeBags. By using our website, you agree to the following terms and conditions.
      </p>

      <h2 className="text-2xl font-semibold mt-6 mb-2">1. General Conditions</h2>
      <p className="text-gray-600">
        You must be at least 18 years old to use our services. We reserve the right to refuse service to anyone.
      </p>

      <h2 className="text-2xl font-semibold mt-6 mb-2">2. Product Information</h2>
      <p className="text-gray-600">
        We make every effort to display product information accurately, but we do not guarantee that all descriptions are error-free.
      </p>

      <h2 className="text-2xl font-semibold mt-6 mb-2">3. Changes to Terms</h2>
      <p className="text-gray-600">
        We reserve the right to modify these terms at any time. Continued use of the website means acceptance of the changes.
      </p>
    </div>
  );
};

export default TermsOfService;
