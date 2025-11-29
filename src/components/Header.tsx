import { useState } from "react";
import { Link } from "react-router-dom";
import { Search, User, Heart, ShoppingBag, Menu, X, Mic } from "lucide-react";
import rewolfesLogo from "@/assets/rewolfes-logo.png";

const navItems = [
  { label: "MEN", href: "/men" },
  { label: "WOMEN", href: "/women" },
  { label: "KIDS", href: "/kids" },
  // { label: "SNEAKERS", href: "/sneakers" },
];

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [cartCount] = useState(2);

  return (
    <header className="sticky top-0 z-50 bg-background header-shadow">
      {/* Promo Banner */}
      {/* <div className="promo-banner py-2 text-center text-sm font-medium">
        <span>🎉 FLAT 50% OFF on Select Styles! Use code: </span>
        <span className="font-bold">STYLE50</span>
      </div> */}

      <div className="container">
        <div className="flex items-center justify-between h-[70px]">
          {/* Mobile Menu Button */}
          <button
            className="lg:hidden icon-btn"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Navigation - Desktop */}
          <nav className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.label}
                to={item.href}
                className="nav-link text-foreground hover:text-primary"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Logo */}
          <Link to="/" className="flex items-center">
            <img 
              src={rewolfesLogo} 
              alt="Rewolfes - Wear the Wild" 
              className="h-12 md:h-16 w-auto object-contain"
            />
          </Link>

          {/* Search & Actions */}
          <div className="flex items-center gap-2 md:gap-4">
            {/* Search - Desktop */}
            <div className="hidden md:flex relative items-center">
              <Search className="absolute left-3 text-muted-foreground" size={18} />
              <input
                type="text"
                placeholder="What are you looking for?"
                className="search-input w-64 lg:w-80"
              />
              <button className="absolute right-3 text-muted-foreground hover:text-primary transition-colors">
                <Mic size={18} />
              </button>
            </div>

            {/* Search - Mobile */}
            <button className="md:hidden icon-btn">
              <Search size={22} />
            </button>

            {/* User */}
            <button className="icon-btn hidden sm:flex">
              <User size={22} />
            </button>

            {/* Wishlist */}
            <button className="icon-btn">
              <Heart size={22} />            </button>

            {/* Cart */}
            <button className="icon-btn">
              <ShoppingBag size={22} />
              {cartCount > 0 && (
                <span className="cart-badge">{cartCount}</span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-background border-t border-border animate-fade-in">
          <nav className="container py-4 space-y-4">
            {navItems.map((item) => (
              <Link
                key={item.label}
                to={item.href}
                className="block py-2 font-semibold text-foreground hover:text-primary"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-4 border-t border-border">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                <input
                  type="text"
                  placeholder="What are you looking for?"
                  className="search-input w-full"
                />
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
