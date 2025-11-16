// src/components/Navbar.jsx
import React, { useState } from 'react';
import {
  Menu, X, ChevronRight, Plus, Minus,
  Calendar, Heart, Crown, Users, Home,
  Image, Video, Newspaper, Gift, ShoppingBag, Mail, Phone
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Marquee from 'react-fast-marquee';
import images from '../constants/images';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileExpanded, setMobileExpanded] = useState({});

  const navItems = [
    // { name: 'About', href: '/about' },
    {
      name: 'History',
      hasDropdown: true,
      dropdown: [
        { name: 'History of Kajola-Ijesa', href: '/story/kajola', icon: <Home className="w-4 h-4" /> },
        { name: 'History of Odun Obokun', href: '/story/odun', icon: <Calendar className="w-4 h-4" /> },
        { name: 'Significance & Traditions', href: '/story/traditions', icon: <Heart className="w-4 h-4" /> },
      ]
    },
    {
      name: 'Greetings',
      hasDropdown: true,
      dropdown: [
        { name: 'Royal Greetings', href: '/greetings/royal', icon: <Crown className="w-4 h-4" /> },
        { name: 'Goodwill Messages', href: '/greetings/goodwill', icon: <Heart className="w-4 h-4" /> },
        { name: 'Oriki Ijesa', href: '/greetings/oriki', icon: <Users className="w-4 h-4" /> },
      ]
    },
    {
      name: 'Monarchy',
      hasDropdown: true,
      dropdown: [
        { name: 'The Looja of Kajola-Ijesa', href: '/monarchy/looja', icon: <Crown className="w-4 h-4" /> },
        { name: 'Past Rulers', href: '/monarchy/past', icon: <Users className="w-4 h-4" /> },
        { name: 'The Kingmakers', href: '/monarchy/kingmakers', icon: <Users className="w-4 h-4" /> },
      ]
    },
    {
      name: 'Culture',
      hasDropdown: true,
      dropdown: [
        { name: 'Chiefs', href: '/culture/chiefs', icon: <Users className="w-4 h-4" /> },
        { name: 'Compounds & Families', href: '/culture/families', icon: <Home className="w-4 h-4" /> },
        { name: 'Dignitaries & Patrons', href: '/culture/patrons', icon: <Users className="w-4 h-4" /> },
        { name: 'Kajola-Ijesa Heritage', href: '/culture/heritage', icon: <Heart className="w-4 h-4" /> },
      ]
    },
    {
      name: 'Events',
      hasDropdown: true,
      dropdown: [
        { name: 'Festival Schedule', href: '/events/schedule', icon: <Calendar className="w-4 h-4" /> },
        { name: 'Photo Gallery', href: '/events/gallery', icon: <Image className="w-4 h-4" /> },
        { name: 'Video Archives', href: '/events/videos', icon: <Video className="w-4 h-4" /> },
        { name: 'News & Updates', href: '/events/news', icon: <Newspaper className="w-4 h-4" /> },
      ]
    },
    {
      name: 'Donation',
      hasDropdown: true,
      dropdown: [
        { name: 'Donate & Support', href: '/involved/donate', icon: <Gift className="w-4 h-4" /> },
        { name: 'Advertise', href: '/involved/advert', icon: <Newspaper className="w-4 h-4" /> },
        // { name: 'Buy Crafts', href: '/involved/sales', icon: <ShoppingBag className="w-4 h-4" /> },
        { name: 'Volunteer', href: '/involved/volunteer', icon: <Users className="w-4 h-4" /> },
      ]
    },
     { name: 'Buy Crafts', href: '/shop' },
  ];

  const handleMouseEnter = (name) => {
    const item = navItems.find(i => i.name === name);
    if (item?.hasDropdown) setActiveDropdown(name);
  };
  const handleMouseLeave = () => setActiveDropdown(null);

  const toggleMobileDropdown = (name) => {
    setMobileExpanded(prev => ({
      ...prev,
      [name]: !prev[name]
    }));
  };

  return (
    <>
      {/* ---------- MARQUEE (keeps its colour) ---------- */}
      <div className="bg-gradient-to-r from-purple-900 via-pink-800 to-purple-900 text-white overflow-hidden">
        <Marquee speed={60} gradient={false}>
          <div className="flex items-center gap-10 py-2 text-sm font-medium">
            <span className="flex items-center gap-2 whitespace-nowrap">
              <Calendar className="w-5 h-5 text-yellow-400 animate-pulse" />
              <span className="text-yellow-300">Odun Obokun Kajola-Ijesa</span>
              <span className="mx-2">•</span>
              <span className="text-yellow-400 font-bold">Dec 18, 2025</span>
            </span>
            <span className="text-pink-100">Royal Procession • Cultural Dance • Traditional Drums</span>
          </div>
        </Marquee>
      </div>

      {/* ---------- NAVBAR (keeps its colour) ---------- */}
      <nav className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">

            {/* Logo – left */}
            <Link to="/" className="flex items-center gap-3">
              <img src={images.logo} alt="MT Kajola-Ijesa" className="h-10 w-10 object-contain" />
              <span className="hidden sm:block text-xs font-semibold text-gray-600 tracking-widest">
                MT KAJOLA-IJESA
              </span>
            </Link>

            {/* Desktop Nav – centre */}
            <div className="hidden lg:flex items-center justify-center flex-1 px-8 space-x-1">
              {navItems.map((item) => (
                <div
                  key={item.name}
                  className="relative group"
                  onMouseEnter={() => handleMouseEnter(item.name)}
                  onMouseLeave={handleMouseLeave}
                >
                  {item.href ? (
                    <Link
                      to={item.href}
                      className="flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-gray-700 hover:text-purple-600 transition-all hover:bg-purple-50 rounded-lg"
                    >
                      {item.name}
                      <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-purple-600 transition-all group-hover:w-full"></span>
                    </Link>
                  ) : (
                    <button className="flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-gray-700 hover:text-purple-600 transition-all hover:bg-purple-50 rounded-lg">
                      {item.name}
                      {item.hasDropdown && (
                        <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      )}
                      <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-purple-600 transition-all group-hover:w-full"></span>
                    </button>
                  )}

                  {/* Desktop Dropdown */}
                  <AnimatePresence>
                    {item.hasDropdown && activeDropdown === item.name && (
                      <motion.div
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-64 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden"
                      >
                        <div className="py-2">
                          {item.dropdown.map((sub) => (
                            <Link
                              key={sub.name}
                              to={sub.href}
                              className="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:text-purple-600 hover:bg-purple-50 transition-all"
                            >
                              <span className="text-purple-600">{sub.icon}</span>
                              <span>{sub.name}</span>
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>

            {/* Contact button – right (desktop) */}
            <div className="hidden lg:block">
              <Link
                to="/contact"
                className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-purple-600 to-pink-600 text-white text-sm font-medium rounded-full hover:shadow-lg transition-all hover:scale-105"
              >
                <Phone className="w-4 h-4" />
                Contact Us
              </Link>
            </div>

            {/* Mobile toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100 text-gray-700"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* ---------- MOBILE MENU (no body colour) ---------- */}
        <AnimatePresence>
          {mobileOpen && (
            <>
              {/* overlay – semi-transparent, no colour bleed */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40 lg:hidden"
                onClick={() => setMobileOpen(false)}
              />

              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 30, stiffness: 300 }}
                className="fixed right-0 top-0 h-full w-full max-w-sm bg-white shadow-2xl z-50 overflow-y-auto"
              >
                <div className="p-6 border-b">
                  <div className="flex items-center justify-between mb-6">
                    <Link to="/" className="flex items-center gap-3" onClick={() => setMobileOpen(false)}>
                      <img src={images.logo} alt="Logo" className="h-10 w-10" />
                      <span className="text-sm font-bold text-gray-700">MT KAJOLA-IJESA</span>
                    </Link>
                    <button
                      onClick={() => setMobileOpen(false)}
                      className existential="p-2 rounded-lg hover:bg-gray-100"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <Link
                    to="/contact"
                    onClick={() => setMobileOpen(false)}
                    className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-medium rounded-xl mb-6"
                  >
                    <Phone className="w-4 h-4" />
                    Contact Us
                  </Link>
                </div>

                <div className="p-4 space-y-1">
                  {navItems.map((item) => (
                    <div key={item.name}>
                      {item.href ? (
                        <Link
                          to={item.href}
                          onClick={() => setMobileOpen(false)}
                          className="block px-4 py-3 text-base font-medium text-gray-800 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-all"
                        >
                          {item.name}
                        </Link>
                      ) : (
                        <>
                          <button
                            onClick={() => toggleMobileDropdown(item.name)}
                            className="w-full flex items-center justify-between px-4 py-3 text-left text-base font-medium text-gray-800 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-all"
                          >
                            <span>{item.name}</span>
                            {mobileExpanded[item.name] ? (
                              <Minus className="w-5 h-5 text-purple-600" />
                            ) : (
                              <Plus className="w-5 h-5 text-purple-600" />
                            )}
                          </button>

                          <AnimatePresence>
                            {mobileExpanded[item.name] && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.2 }}
                                className="overflow-hidden"
                              >
                                <div className="pl-8 pr-4 py-1 space-y-1">
                                  {item.dropdown.map((sub) => (
                                    <Link
                                      key={sub.name}
                                      to={sub.href}
                                      onClick={() => setMobileOpen(false)}
                                      className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-600 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-all"
                                    >
                                      {sub.icon}
                                      {sub.name}
                                    </Link>
                                  ))}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </>
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
};

export default Navbar;