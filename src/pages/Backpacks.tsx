import React from "react";

const exchangeRate = 280; // Example exchange rate (1 USD = 280 PKR)

const backpacks = [
  {
    id: 1,
    name: "Leather Fashion Backpack",
    price: 299.99,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=870",
    description: "Stylish leather backpack for the modern woman.",
    status: "in-stock" // Product status
  },
  {
    id: 2,
    name: "Mini Designer Backpack",
    price: 249.99,
    image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&q=80&w=876",
    description: "Compact designer backpack for everyday essentials.",
    status: "coming-soon" // Product status
  },
  {
    id: 3,
    name: "Travel Backpack",
    price: 349.99,
    image: "https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&q=80&w=774",
    description: "Spacious travel backpack with multiple compartments.",
    status: "stock-out" // Product status
  },
  {
    id: 4,
    name: "Sporty Outdoor Backpack",
    price: 259.99,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=870",
    description: "Durable backpack designed for outdoor adventures.",
    status: "in-stock" // Product status
  },
  {
    id: 5,
    name: "Urban Backpack",
    price: 219.99,
    image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&q=80&w=876",
    description: "Sleek backpack for urban commuters.",
    status: "coming-soon" // Product status
  }
];

function Backpacks() {
  const whatsappNumber = "03287445683";

  return (
    <div className="pt-24 pb-12">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-serif mb-8">Backpacks Collection</h1>
        <p className="text-gray-600 mb-12">Explore our collection of fashionable and functional backpacks, perfect for the modern lifestyle.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {backpacks.map((bag) => {
            // Convert price to PKR
            const priceInPKR = (bag.price * exchangeRate).toFixed(0);
            // Calculate 60% discount
            const discountedPrice = (priceInPKR * 0.40).toFixed(0);

            return (
              <div key={bag.id} className="bg-white rounded-lg shadow-lg overflow-hidden relative">
                <div className="h-64 overflow-hidden">
                  <img 
                    src={bag.image} 
                    alt={bag.name}
                    className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{bag.name}</h3>
                  <p className="text-gray-600 mb-4">{bag.description}</p>

                  {/* Display product status */}
                  {bag.status === "coming-soon" && (
                    <span className="absolute top-2 left-2 bg-yellow-500 text-white text-xs font-bold py-1 px-3 rounded-full">
                      Coming Soon
                    </span>
                  )}
                  {bag.status === "stock-out" && (
                    <span className="absolute top-2 left-2 bg-red-600 text-white text-xs font-bold py-1 px-3 rounded-full">
                      Stock Out
                    </span>
                  )}

                  <div className="flex justify-between items-center">
                    <span className="line-through text-red-600">PKR {priceInPKR}</span>
                    <span className="text-lg text-green-600">Now: PKR {discountedPrice}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    {bag.status === "in-stock" && (
                      <a 
                        href={`https://wa.me/${whatsappNumber}?text=Hello,%20I%20want%20to%20order:%20${bag.name}%20for%20PKR%20${discountedPrice}`} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded transition-colors"
                      >
                        Order Now
                      </a>
                    )}
                    {bag.status === "coming-soon" && (
                      <button disabled className="bg-gray-400 text-white px-6 py-2 rounded cursor-not-allowed">
                        Coming Soon
                      </button>
                    )}
                    {bag.status === "stock-out" && (
                      <button disabled className="bg-gray-400 text-white px-6 py-2 rounded cursor-not-allowed">
                        Out of Stock
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default Backpacks;
