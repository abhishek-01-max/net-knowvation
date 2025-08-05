import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, Bell, ChevronDown, Menu, User } from "lucide-react";
import { ThemeSwitcher } from "./theme-switcher";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "./button";
import { Input } from "./input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./dropdown-menu";

export function NetflixHeader() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const { isAuthenticated, currentProfile, logout } = useAuth();
  const navigate = useNavigate();

  // Handle scroll effect
  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setShowSearch(false);
      setSearchQuery("");
    }
  };

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-netflix-black dark:bg-netflix-black bg-white dark:shadow-none shadow-md"
          : "bg-gradient-to-b from-black/70 to-transparent dark:from-black/70 from-white/70"
      }`}
    >
      <div className="flex items-center justify-between px-4 py-4 md:px-16">
        {/* Logo and Navigation */}
        <div className="flex items-center space-x-8">
          <Link to="/" className="flex-shrink-0">
            <div className="text-netflix-red text-2xl font-bold">NETFLIX</div>
          </Link>
          
          {/* Desktop Navigation */}
          {isAuthenticated && (
            <nav className="hidden md:flex space-x-6">
              <Link to="/" className="text-black dark:text-white hover:text-gray-600 dark:hover:text-gray-300 transition-colors">
                Home
              </Link>
              <Link to="/tv-shows" className="text-black dark:text-white hover:text-gray-600 dark:hover:text-gray-300 transition-colors">
                TV Shows
              </Link>
              <Link to="/movies" className="text-black dark:text-white hover:text-gray-600 dark:hover:text-gray-300 transition-colors">
                Movies
              </Link>
              <Link to="/new-popular" className="text-black dark:text-white hover:text-gray-600 dark:hover:text-gray-300 transition-colors">
                New & Popular
              </Link>
              <Link to="/my-list" className="text-black dark:text-white hover:text-gray-600 dark:hover:text-gray-300 transition-colors">
                My List
              </Link>
              <Link to="/browse-languages" className="text-black dark:text-white hover:text-gray-600 dark:hover:text-gray-300 transition-colors">
                Browse by Languages
              </Link>
            </nav>
          )}
        </div>

        {/* Right Side - Search, Notifications, Profile */}
        <div className="flex items-center space-x-4">
          {/* Theme Switcher */}
          <ThemeSwitcher />

          {isAuthenticated ? (
            <>
              {/* Search */}
              <div className="relative">
                {showSearch ? (
                  <form onSubmit={handleSearch} className="flex items-center bg-white dark:bg-black border border-black dark:border-white">
                    <Search className="w-5 h-5 text-black dark:text-white ml-3" />
                    <Input
                      type="text"
                      placeholder="Search titles, people, genres"
                      className="bg-transparent border-0 text-black dark:text-white placeholder-gray-400 focus:ring-0 w-64"
                      autoFocus
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      onBlur={(e) => {
                        // Only close if not clicking submit
                        setTimeout(() => setShowSearch(false), 100);
                      }}
                    />
                  </form>
                ) : (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowSearch(true)}
                    className="text-black dark:text-white hover:bg-transparent p-2"
                  >
                    <Search className="w-5 h-5" />
                  </Button>
                )}
              </div>

              {/* Notifications */}
              <Button
                variant="ghost"
                size="sm"
                className="text-black dark:text-white hover:bg-transparent p-2"
              >
                <Bell className="w-5 h-5" />
              </Button>

              {/* Profile Dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    className="flex items-center space-x-2 text-black dark:text-white hover:bg-transparent p-0"
                  >
                    {currentProfile ? (
                      <div className="w-8 h-8 rounded overflow-hidden">
                        <img
                          src={currentProfile.avatar}
                          alt={currentProfile.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ) : (
                      <div className="w-8 h-8 bg-netflix-red rounded flex items-center justify-center">
                        <User className="w-4 h-4 text-white" />
                      </div>
                    )}
                    <ChevronDown className="w-4 h-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48 bg-white dark:bg-black border-gray-300 dark:border-gray-700">
                  <DropdownMenuItem
                    className="text-black dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800"
                    asChild
                  >
                    <Link to="/profiles">Switch Profiles</Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator className="bg-gray-300 dark:bg-gray-700" />
                  <DropdownMenuItem
                    className="text-black dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800"
                    asChild
                  >
                    <Link to="/settings">Account Settings</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    className="text-black dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800"
                    asChild
                  >
                    <Link to="/help">Help Center</Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator className="bg-gray-300 dark:bg-gray-700" />
                  <DropdownMenuItem
                    className="text-black dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800"
                    onClick={logout}
                  >
                    Sign out of Netflix
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          ) : (
            /* Authentication buttons */
            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="sm"
                className="text-black dark:text-white hover:bg-transparent"
                asChild
              >
                <Link to="/login">Sign In</Link>
              </Button>
              <Button
                size="sm"
                className="bg-netflix-red hover:bg-red-700 text-white"
                asChild
              >
                <Link to="/register">Sign Up</Link>
              </Button>
            </div>
          )}

          {/* Mobile Menu */}
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden text-black dark:text-white hover:bg-transparent p-2"
          >
            <Menu className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </header>
  );
}
