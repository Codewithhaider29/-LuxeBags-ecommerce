import React, { useState } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Menu, X, Facebook, Instagram, Twitter, Mail, Phone, MapPin, Star, Truck, Tag, ChevronDown } from 'lucide-react';

// Import pages
import ToteBags from './pages/ToteBags';
import ShoulderBags from './pages/ShoulderBags';
import Clutches from './pages/Clutches';
import Backpacks from './pages/Backpacks';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const location = useLocation();
  
  const categories = [
    { id: 1, name: "Tote Bags", count: 24, path: "/tote-bags" },
    { id: 2, name: "Shoulder Bags", count: 18, path: "/shoulder-bags" },
    { id: 3, name: "Clutches", count: 12, path: "/clutches" },
    { id: 4, name: "Backpacks", count: 15, path: "/backpacks" }
  ];

  const isHomePage = location.pathname === '/';
  
  return (
    <div className="fixed min-h-screen bg-white">
      {/* Promotional Banner */}
      <div className="bg-red-600 text-white py-2">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm">
            <div className="flex items-center">
              <Tag className="h-4 w-4 mr-2" />
              <span>Flat 20% Off on New Collection – Shop Now!</span>
            </div>
            <div className="flex items-center mt-2 md:mt-0">
              <Truck className="h-4 w-4 mr-2" />
              <span>Free Shipping on Orders Above Rs. 5000</span>
            </div>
          </div>
        </div>
      </div>

      {/* Header */}
      <header className="fixed w-full bg-black/95 text-white z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center">
              <Link to="/" className="flex items-center">
                <ShoppingBag className="h-8 w-8 text-red-600" />
                <span className="ml-2 text-2xl font-serif">LuxeBags</span>
              </Link>
            </div>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <Link to="/" className="hover:text-red-600 transition-colors">Home</Link>
              
              {/* Categories Dropdown */}
              <div className="relative">
                <button 
                  className="flex items-center hover:text-red-600 transition-colors"
                  onClick={() => setIsCategoryOpen(!isCategoryOpen)}
                >
                  Products
                  <ChevronDown className="h-4 w-4 ml-1" />
                </button>
                
                {isCategoryOpen && (
                  <div 
                    className="absolute top-full left-0 mt-2 w-48 bg-white text-gray-800 rounded-lg shadow-lg py-2"
                    onMouseLeave={() => setIsCategoryOpen(false)}
                  >
                    {categories.map(category => (
                      <Link
                        key={category.id}
                        to={category.path}
                        className="flex items-center justify-between px-4 py-2 hover:bg-gray-100"
                        onClick={() => setIsCategoryOpen(false)}
                      >
                        <span>{category.name}</span>
                        <span className="text-sm text-gray-500">{category.count}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
              
              {isHomePage && (
                <>
                  <a href="#testimonials" className="hover:text-red-600 transition-colors">Testimonials</a>
                  <a href="#contact" className="hover:text-red-600 transition-colors">Contact</a>
                </>
              )}
            </nav>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-black/95">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <Link 
                to="/" 
                className="block px-3 py-2 hover:text-red-600 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              
              {/* Mobile Categories */}
              <div className="px-3 py-2">
                <button 
                  className="flex items-center w-full hover:text-red-600 transition-colors"
                  onClick={() => setIsCategoryOpen(!isCategoryOpen)}
                >
                  Products
                  <ChevronDown className={`h-4 w-4 ml-1 transform transition-transform ${isCategoryOpen ? 'rotate-180' : ''}`} />
                </button>
                
                {isCategoryOpen && (
                  <div className="mt-2 pl-4 space-y-2">
                    {categories.map(category => (
                      <Link
                        key={category.id}
                        to={category.path}
                        className="block text-gray-300 hover:text-red-600 transition-colors"
                        onClick={() => {
                          setIsCategoryOpen(false);
                          setIsMenuOpen(false);
                        }}
                      >
                        {category.name} ({category.count})
                      </Link>
                    ))}
                  </div>
                )}
              </div>
              
              {isHomePage && (
                <>
                  <a 
                    href="#testimonials" 
                    className="block px-3 py-2 hover:text-red-600 transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Testimonials
                  </a>
                  <a 
                    href="#contact" 
                    className="block px-3 py-2 hover:text-red-600 transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Contact
                  </a>
                </>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/tote-bags" element={<ToteBags />} />
        <Route path="/shoulder-bags" element={<ShoulderBags />} />
        <Route path="/clutches" element={<Clutches />} />
        <Route path="/backpacks" element={<Backpacks />} />
      </Routes>

      {/* Footer */}
      <footer className="bg-black text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <ShoppingBag className="h-6 w-6 text-red-600" />
                <span className="ml-2 text-xl font-serif">LuxeBags</span>
              </div>
              <p className="text-gray-400">Elevating your style with premium handbags.</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li><Link to="/" className="text-gray-400 hover:text-white">Home</Link></li>
                {categories.map(category => (
                  <li key={category.id}>
                    <Link to={category.path} className="text-gray-400 hover:text-white">
                      {category.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Follow Us</h3>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-white">
                  <Facebook className="h-6 w-6" />
                </a>
                <a href="#" className="text-gray-400 hover:text-white">
                  <Instagram className="h-6 w-6" />
                </a>
                <a href="#" className="text-gray-400 hover:text-white">
                  <Twitter className="h-6 w-6" />
                </a>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Newsletter</h3>
              <div className="flex">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="px-4 py-2 bg-gray-800 text-white rounded-l focus:outline-none"
                />
                <button className="bg-red-600 hover:bg-red-700 px-4 rounded-r transition-colors">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
          
          {/* Terms and Copyright */}
          <div className="border-t border-gray-800 mt-8 pt-8">
            <div className="text-center text-gray-400 space-y-4">
              <div className="flex justify-center space-x-4 text-sm">
                <a href="#" className="hover:text-white">Terms of Service</a>
                <span>•</span>
                <a href="#" className="hover:text-white">Privacy Policy</a>
                <span>•</span>
                <a href="#" className="hover:text-white">Shipping Policy</a>
                <span>•</span>
                <a href="#" className="hover:text-white">Returns & Exchanges</a>
              </div>
              <p>&copy; 2024 LuxeBags. All rights reserved.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

// HomePage component
function HomePage() {
  const products = [
    {
      id: 1,
      name: "Classic Leather Tote",
      price: 299.99,
      image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=870"
    },
    {
      id: 2,
      name: "Elegant Evening Clutch",
      price: 199.99,
      image: "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&q=80&w=871"
    },
    {
      id: 3,
      name: "Designer Shoulder Bag",
      price: 399.99,
      image: "https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&q=80&w=774"
    },
    {
      id: 4,
      name: "Premium Crossbody",
      price: 249.99,
      image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&q=80&w=876"
    }
  ];

  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      rating: 5,
      comment: "The quality of my new tote bag is exceptional. The leather is butter-soft and the craftsmanship is impeccable.",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200"
    },
    {
      id: 2,
      name: "Emily Chen",
      rating: 5,
      comment: "I've received countless compliments on my evening clutch. The design is timeless and elegant.",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200"
    },
    {
      id: 3,
      name: "Maria Garcia",
      rating: 5,
      comment: "The customer service is outstanding, and the bag quality exceeds expectations. Highly recommended!",
      image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=200"
    }
  ];

  const ratings = {
    5: 85,
    4: 10,
    3: 3,
    2: 1,
    1: 1
  };

  return (
    <>
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center">
        <video 
          autoPlay 
          loop 
          muted 
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="https://player.vimeo.com/external/451898843.sd.mp4?s=0ea06408c9e13af4068f98c0dba0a6d4f9c9e8d3&profile_id=164&oauth2_token_id=57447761" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative text-center text-white">
          <h1 className="text-5xl md:text-7xl font-serif mb-4">Elegance in Every Carry</h1>
          <p className="text-xl md:text-2xl">Discover our exclusive collection of luxury handbags</p>
          <button className="mt-8 bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-full transition-colors">
            Shop Now
          </button>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-serif text-center mb-12">Featured Collection</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map(product => (
              <div key={product.id} className="bg-white rounded-lg shadow-lg overflow-hidden">
                <div className="h-64 overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
                  <p className="text-gray-600 mb-4">${product.price}</p>
                  <button className="w-full bg-maroon-600 hover:bg-maroon-700 text-white py-2 rounded transition-colors">
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-serif text-center mb-12">Customer Reviews</h2>
          
          {/* Overall Rating */}
          <div className="max-w-4xl mx-auto mb-16">
            <div className="text-center mb-8">
              <div className="text-6xl font-bold mb-2">4.8</div>
              <div className="flex justify-center mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-6 w-6 text-yellow-400 fill-current" />
                ))}
              </div>
              <div className="text-gray-600">Based on 2,394 reviews</div>
            </div>
            
            {/* Rating Breakdown */}
            <div className="space-y-3">
              {Object.entries(ratings).reverse().map(([stars, percentage]) => (
                <div key={stars} className="flex items-center">
                  <div className="w-20 text-sm text-gray-600">{stars} stars</div>
                  <div className="flex-1 mx-4">
                    <div className="h-2 bg-gray-200 rounded">
                      <div 
                        className="h-2 bg-yellow-400 rounded"
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                  </div>
                  <div className="w-16 text-sm text-gray-600">{percentage}%</div>
                </div>
              ))}
            </div>
          </div>

          {/* Testimonial Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map(testimonial => (
              <div key={testimonial.id} className="bg-gray-50 p-6 rounded-lg">
                <div className="flex items-center mb-4">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div className="ml-4">
                    <h3 className="font-semibold">{testimonial.name}</h3>
                    <div className="flex">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-gray-600 italic">{testimonial.comment}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-serif text-center mb-12">Contact Us</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <form className="space-y-6">
                  <div>
                    <label className="block text-gray-700 mb-2">Name</label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-red-600"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-2">Email</label>
                    <input 
                      type="email" 
                      className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-red-600"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-2">Message</label>
                    <textarea 
                      className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-red-600"
                      rows={4}
                    ></textarea>
                  </div>
                  <button className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded transition-colors">
                    Send Message
                  </button>
                </form>
              </div>
              <div className="space-y-6">
                <div className="flex items-center">
                  <MapPin className="h-6 w-6 text-red-600" />
                  <span className="ml-4">123 Fashion Street, New York, NY 10001</span>
                </div>
                <div className="flex items-center">
                  <Phone className="h-6 w-6 text-red-600" />
                  <span className="ml-4">+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center">
                  <Mail className="h-6 w-6 text-red-600" />
                  <span className="ml-4">contact@luxebags.com</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default App;