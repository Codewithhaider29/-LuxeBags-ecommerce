import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ShoppingBag, Menu, X, ChevronDown, Truck, Tag } from "lucide-react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const location = useLocation();

  const categories = [
    { id: 1, name: "Tote Bags", path: "/tote-bags" },
    { id: 2, name: "Shoulder Bags", path: "/shoulder-bags" },
    { id: 3, name: "Clutches", path: "/clutches" },
    { id: 4, name: "Backpacks", path: "/backpacks" },
  ];

  const isHomePage = location.pathname === "/";
  const [timeLeft] = useState("Free Shipping from 22nd March to 10th April");

  return (
    <>
      <div className="fixed top-0 w-full bg-[#D91E18] text-white py-2 z-50">
        <div className="container mx-auto px-4 flex justify-between items-center text-sm">
          <div className="flex items-center">
            <Tag className="h-4 w-4 mr-2" />
            <span>Flat 60% Off on New Collection – Shop Now!</span>
          </div>
          <div className="hidden md:flex items-center">
            <Truck className="h-4 w-4 mr-2" />
            <span>{timeLeft}</span>
          </div>
        </div>
      </div>

      <div className="fixed top-16 w-full bg-[#FF4D4D] text-white py-2 z-50">
        <div className="container mx-auto px-4 flex justify-center">
          <div className="w-full h-8 overflow-hidden relative">
            <div className="absolute animate-slide-tb">
              <span className="flex items-center justify-center px-4">{timeLeft}</span>
            </div>
          </div>
        </div>
      </div>

      <header className="fixed w-full bg-[#1A1A1A] text-white z-50 mt-9 shadow-md">
        <div className="container mx-auto px-4 flex items-center justify-between h-20">
          <Link to="/" className="flex items-center">
            <ShoppingBag className="h-8 w-8 text-[#D91E18]" />
            <span className="ml-2 text-2xl font-serif">LuxeBags</span>
          </Link>

          <nav className="hidden md:flex items-center space-x-8 mr-10">
            <Link to="/" className="hover:text-[#FF4D4D] transition-colors">Home</Link>

            <div className="relative">
              <button
                className="flex items-center hover:text-[#FF4D4D] transition-colors"
                onClick={() => setIsCategoryOpen(!isCategoryOpen)}
                aria-expanded={isCategoryOpen}
              >
                Products <ChevronDown className="h-4 w-4 ml-2" />
              </button>

              {isCategoryOpen && (
                <div className="absolute top-full left-0  mt-2 w-48 bg-white text-gray-800 rounded-lg shadow-lg py-2">
                  {categories.map((category) => (
                    <Link
                      key={category.id}
                      to={category.path}
                      className="block px-4 py-2 hover:bg-gray-100"
                      onClick={() => setIsCategoryOpen(false)}
                    >
                      {category.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {isHomePage && (
              <>
                <a href="#testimonials" className="hover:text-[#FF4D4D] transition-colors">Testimonials</a>
                <a href="#contact" className="hover:text-[#FF4D4D] transition-colors">Contact</a>
              </>
            )}
          </nav>

          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Toggle menu">
            {isMenuOpen ? <X className="w-8 h-8 text-white" /> : <Menu className="w-8 h-8 text-white" />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="fixed inset-0 bg-black/80 z-40 ">
            <div className="absolute top-0 left-0 w-3/4 h-full bg-[#1A1A1A] text-white p-6 shadow-lg">
              <button className="absolute top-4 right-4" onClick={() => setIsMenuOpen(false)} aria-label="Close menu">
                <X className="w-6 h-6 text-[#D91E18]" />
              </button>

              <nav className="mt-10 space-y-4">
                <Link to="/" className="block text-lg font-medium hover:text-[#FF4D4D] transition" onClick={() => setIsMenuOpen(false)}>
                  Home
                </Link>

                <div className="relative">
                  <button
                    className="flex justify-between w-full text-lg font-medium hover:text-[#FF4D4D] transition"
                    onClick={() => setIsCategoryOpen(!isCategoryOpen)}
                    aria-expanded={isCategoryOpen}
                  >
                    Products <ChevronDown className="w-5 h-5 " />
                  </button>

                  {isCategoryOpen && (
                    <div className="mt-2 pl-4 space-y-2 ">
                      {categories.map((category) => (
                        <Link
                          key={category.id}
                          to={category.path}
                          className="block text-base text-gray-400 hover:text-white transition"
                          onClick={() => {
                            setIsCategoryOpen(false);
                            setIsMenuOpen(false);
                          }}
                        >
                          {category.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                {isHomePage && (
                  <>
                    <a href="#testimonials" className="block text-lg font-medium hover:text-[#FF4D4D] transition" onClick={() => setIsMenuOpen(false)}>
                      Testimonials
                    </a>
                    <a href="#contact" className="block text-lg font-medium hover:text-[#FF4D4D] transition" onClick={() => setIsMenuOpen(false)}>
                      Contact
                    </a>
                  </>
                )}
              </nav>
            </div>
          </div>
        )}
      </header>

      <style>
        {`
          .animate-slide-tb {
            animation: slide-tb 10s infinite;
          }

          @keyframes slide-tb {
            0% {
              transform: translateY(100%);
            }
            100% {
              transform: translateY(-100%);
            }
          }
        `}
      </style>
    </>
  );
};

export default Header;