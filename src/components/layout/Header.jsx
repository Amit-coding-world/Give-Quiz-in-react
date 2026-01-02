import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

// Custom hook for navigation data
const useNavigation = () => {
  const links = [
    { name: "Home", href: "#" },
    { name: "Categories", href: "#" },
    { name: "Leaderboard", href: "#" },
    { name: "About Us", href: "#" },
  ];
  return links;
};

// Reusable Navigation Component
const NavLinks = ({ isMobile, onItemClick }) => {
  const links = useNavigation();
  
  const mobileClasses = "block text-gray-600 hover:text-red-600 font-medium transition duration-200";
  const desktopClasses = "text-gray-600 hover:text-red-600 font-medium transition duration-300";

  return (
    <>
      {links.map((link) => (
        <a
          key={link.name}
          href={link.href}
          className={isMobile ? mobileClasses : desktopClasses}
          onClick={onItemClick}
        >
          {link.name}
        </a>
      ))}
    </>
  );
};

function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <>
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
              Q
            </div>
            <span className="text-2xl font-bold text-gray-800 tracking-wide">
              Give<span className="text-red-600">Quiz</span>
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <NavLinks isMobile={false} />
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-600 hover:text-red-600 focus:outline-none"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <FaTimes className="w-6 h-6" />
            ) : (
              <FaBars className="w-6 h-6" />
            )}
          </button>
        </nav>

        {/* Mobile Drawer */}
        <div className="md:hidden">
          {/* Backdrop */}
          <div
            className={`fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity duration-300 ${
              isMobileMenuOpen
                ? "opacity-100 pointer-events-auto"
                : "opacity-0 pointer-events-none"
            }`}
            onClick={() => setIsMobileMenuOpen(false)}
          ></div>

          {/* Sidebar */}
          <div
            className={`fixed inset-y-0 right-0 z-50 w-64 bg-white shadow-2xl transform transition-transform duration-300 ease-in-out ${
              isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
            }`}
          >
            <div className="flex flex-col h-full">
              <div className="p-5 flex justify-between items-center border-b">
                <span className="text-xl font-bold text-gray-800">Menu</span>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-gray-500 hover:text-red-600 focus:outline-none"
                >
                  <FaTimes className="w-6 h-6" />
                </button>
              </div>
              <div className="p-5 flex-grow overflow-y-auto space-y-4">
                 <NavLinks isMobile={true} onItemClick={() => setIsMobileMenuOpen(false)} />
              </div>
              <div className="p-5 bg-gray-50 text-center text-xs text-gray-400">
                &copy; {new Date().getFullYear()} GiveQuiz
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}

export default Header;
