import "react";

function CustomerReviews() {
  const exchangeRate = 280; // Example exchange rate (1 USD = 280 PKR)
  
  const products = [
    { id: 1, name: "Classic Leather Tote", price: 299.99, image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=870" },
    { id: 2, name: "Elegant Evening Clutch", price: 199.99, image: "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&q=80&w=871" },
    { id: 3, name: "Designer Shoulder Bag", price: 399.99, image: "https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&q=80&w=774" },
    { id: 4, name: "Premium Crossbody", price: 249.99, image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&q=80&w=876" }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-serif text-center mb-12">Featured Collection</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map(product => {
            // Convert price to PKR
            const priceInPKR = (product.price * exchangeRate).toFixed(0);
            // Calculate 60% discount
            const discountedPrice = (parseFloat(priceInPKR) * 0.40).toFixed(0);

            return (
              <div key={product.id} className="bg-white rounded-lg shadow-lg overflow-hidden">
                <img src={product.image} alt={product.name} className="w-full h-64 object-cover" />
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
                  <p className="text-gray-600 mb-4">
                    <span className="line-through text-red-600">PKR {priceInPKR}</span> <br />
                    <span className="text-green-600">Now: PKR {discountedPrice}</span>
                  </p>
                  {/* WhatsApp Order Button */}
                  <a
                    href={`https://wa.me/923287445683?text=Hello,%20I%20want%20to%20order%20${encodeURIComponent(product.name)}%20for%20PKR%20${discountedPrice}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-center bg-red-600 hover:bg-red-700 text-white py-2 rounded transition"
                  >
                    Order Now
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default CustomerReviews;
