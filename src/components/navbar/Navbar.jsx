import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;

      // Set background based on scroll position
      setIsScrolled(scrollY > 50);

      // Show navbar at top or when scrolling up
      if (scrollY === 0) {
        setIsVisible(true);
      } else if (scrollY < lastScrollY) {
        // Scrolling up
        setIsVisible(true);
      } else if (scrollY > lastScrollY && scrollY > 100) {
        // Scrolling down and past 100px
        setIsVisible(false);
      }

      setLastScrollY(scrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }

    return () => {
      document.body.classList.remove("overflow-hidden");
    };
  }, [isMenuOpen]);

  const navItems1 = [
    { name: "Home", link: "#" },
    { name: "About", link: "#" },
    { name: "Businesses", link: "#" },
  ];

  const navItems2 = [
    { name: "News", link: "#" },
    { name: "Impact", link: "#" },
    { name: "Careers", link: "#" },
  ];

  const mobileNavItems = [
    { name: "Home", link: "#" },
    { name: "About", link: "#" },
    { name: "Businesses", link: "#" },
    { name: "News", link: "#" },
    { name: "Impact", link: "#" },
    { name: "Careers", link: "#" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isVisible
          ? isScrolled
            ? "bg-white backdrop-blur-md shadow-md translate-y-0"
            : "bg-transparent translate-y-0"
          : "-translate-y-full"
      }`}
    >
      <nav className="mx-auto px-4 md:px-14 xl:px-30">
        <div className="flex items-center justify-between h-24">
          {/* Desktop Navigation 1 */}
          <div className="hidden xl:flex space-x-14 h-full items-center">
            {navItems1.map((item) => (
              <div
                key={item.name}
                className="h-full group cursor-pointer relative flex items-center"
              >
                <Link
                  to={item.link}
                  className={`font-special1 font-bold uppercase text-[0.7rem] transition-all duration-300 group-hover:text-[#D9CBB3]  ${
                    isScrolled ? "text-black" : "text-white"
                  }`}
                >
                  {item.name}
                </Link>
                <div className="absolute top-1/2 left-1/2 -translate-y-[50%] -translate-x-[50%] mt-[9px] bg-[#D9CBB3]  w-0 group-hover:w-full h-[1px] transition-all duration-300"></div>
              </div>
            ))}
          </div>
          <div className="font-bold z-50">
            <Link
              to="/"
              className={`text-[2rem] sm:text-4xl font-light transition-colors duration-300 uppercase ${
                isScrolled && !isMenuOpen ? "text-black" : "text-white"
              }`}
            >
              Endeavor
            </Link>
          </div>

          {/* Desktop Navigation 2 */}
          <div className="hidden xl:flex space-x-14 h-full items-center">
            {navItems2.map((item) => (
              <div
                key={item.name}
                className="h-full group cursor-pointer relative flex items-center"
              >
                <Link
                  to={item.link}
                  className={`font-special1 font-bold uppercase text-[0.7rem] transition-all duration-300 group-hover:text-[#D9CBB3]  ${
                    isScrolled ? "text-black" : "text-white"
                  }`}
                >
                  {item.name}
                </Link>
                <div className="absolute top-1/2 left-1/2 -translate-y-[50%] -translate-x-[50%] mt-[9px] bg-[#D9CBB3]  w-0 group-hover:w-full h-[1px] transition-all duration-300"></div>
              </div>
            ))}
          </div>

          {/* Mobile menu button */}
          <div className="z-50 xl:hidden">
            <button
              className={`menu ${isMenuOpen ? "opened" : ""}`}
              aria-label="Main Menu"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <svg width="50" height="50" viewBox="0 0 100 100">
                <path
                  className={`line line1 }`}
                  stroke={
                    isMenuOpen
                      ? "#fff" // When menu is open — black
                      : isScrolled
                      ? "#000" // When scrolled — black
                      : "#fff" // Default — white
                  }
                  d="M 20,29.000046 H 80.000231 C 80.000231,29.000046 94.498839,28.817352 94.532987,66.711331 94.543142,77.980673 90.966081,81.670246 85.259173,81.668997 79.552261,81.667751 75.000211,74.999942 75.000211,74.999942 L 25.000021,25.000058"
                />
                <path
                  className={`line line2 `}
                  stroke={
                    isMenuOpen
                      ? "#fff" // When menu is open — black
                      : isScrolled
                      ? "#000" // When scrolled — black
                      : "#fff" // Default — white
                  }
                  d="M 20,50 H 80"
                />
                <path
                  className={`line line3`}
                  stroke={
                    isMenuOpen
                      ? "#fff" // When menu is open — black
                      : isScrolled
                      ? "#000" // When scrolled — black
                      : "#fff" // Default — white
                  }
                  d="M 20,70.999954 H 80.000231 C 80.000231,70.999954 94.498839,71.182648 94.532987,33.288669 94.543142,22.019327 90.966081,18.329754 85.259173,18.331003 79.552261,18.332249 75.000211,25.000058 75.000211,25.000058 L 25.000021,74.999942"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div
          className={`xl:hidden mobile-menu fixed inset-0 z-40 pt-30 px-10 sm:px-14 h-[100vh] w-[100%] bg-black transition-all duration-500 transform ${
            isMenuOpen
              ? "translate-x-0"
              : "translate-x-full pointer-events-none"
          }`}
        >
          <div className="flex flex-col space-y-8 items-center justify-center w-full h-full absolute top-0 left-0">
            {mobileNavItems.map((item) => (
              <div className="group w-fit" key={item.name}>
                <Link
                  key={item.name}
                  to={item.link}
                  className="font-special1 font-semibold uppercase text-sm transition-all duration-300 text-white group-hover:text-[#D9CBB3] "
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
                <div className="mx-auto bg-[#D9CBB3]  w-0 group-hover:w-full h-[1px] transition-all duration-300"></div>
              </div>
            ))}
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
