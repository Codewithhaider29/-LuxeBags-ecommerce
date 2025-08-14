import React, { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Loader from "./components/Loader";
import Header from "./components/Header";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import Collection from "./pages/Collection";
import ToteBags from "./pages/ToteBags";
import ShoulderBags from "./pages/ShoulderBags";
import Clutches from "./pages/Clutches";
import Backpacks from "./pages/Backpacks";
import TermsOfService from "./pages/TermsOfService";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import ShippingPolicy from "./pages/ShippingPolicy";
import ReturnsExchanges from "./pages/ReturnsExchanges";

const App = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 1500); // Show loader for 1.5 seconds
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {loading && <Loader />} {/* Loader appears while loading */}
      {!loading && (
        <>
          <Header />
          <main className="pt-20">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/collection" element={<Collection />} />
              <Route path="/tote-bags" element={<ToteBags />} />
              <Route path="/shoulder-bags" element={<ShoulderBags />} />
              <Route path="/clutches" element={<Clutches />} />
              <Route path="/backpacks" element={<Backpacks />} />
              <Route path="/terms-of-service" element={<TermsOfService />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/shipping-policy" element={<ShippingPolicy />} />
              <Route path="/returns-exchanges" element={<ReturnsExchanges />} />
            </Routes>
          </main>
          <Footer />
        </>
      )}
    </div>
  );
};

export default App;
