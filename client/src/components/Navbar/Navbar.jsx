import { Link } from "react-router-dom";
import { Menu } from "lucide-react";
import { useEffect, useState } from "react";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white shadow-md py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">

        <Link
          to="/"
          className={`text-3xl font-bold ${
            scrolled ? "text-blue-600" : "text-white"
          }`}
        >
          StudyHub
        </Link>

        <ul
          className={`hidden md:flex gap-8 font-medium ${
            scrolled ? "text-gray-800" : "text-white"
          }`}
        >
          <li><a href="#home">Home</a></li>
          <li><a href="#features">Facilities</a></li>
          <li><a href="#gallery">Gallery</a></li>
          <li><a href="#pricing">Pricing</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>

        <div className="hidden md:flex gap-4">
          <button className="px-5 py-2 rounded-lg border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white transition">
            Login
          </button>

          <button className="px-5 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition">
            Register
          </button>
        </div>

        <button className="md:hidden">
          <Menu
            size={30}
            className={scrolled ? "text-black" : "text-white"}
          />
        </button>

      </div>
    </nav>
  );
}

export default Navbar;