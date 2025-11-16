'use client';

import React from 'react';
import { MapPin, Mail, Heart, Instagram, Facebook, Twitter } from 'lucide-react';
import { motion } from 'framer-motion';

export default function KajolaFooter() {
  return (
    <footer className="bg-gradient-to-t from-amber-800 via-orange-700 to-red-700 text-white py-16 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* About */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h3 className="text-2xl font-bold mb-4">Kajola-Ijesa</h3>
          <p className="text-sm text-amber-100">
            Discover the legacy of "Omo Obokun": rich history, golden heritage, vibrant culture, and the spirit of Osomaalo.
          </p>
        </motion.div>

        {/* Quick Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h4 className="text-xl font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-amber-100">
            <li className="hover:text-white cursor-pointer transition-colors">History</li>
            <li className="hover:text-white cursor-pointer transition-colors">Culture</li>
            <li className="hover:text-white cursor-pointer transition-colors">Monarchy</li>
            <li className="hover:text-white cursor-pointer transition-colors">Festivals</li>
            <li className="hover:text-white cursor-pointer transition-colors">Community</li>
          </ul>
        </motion.div>

        {/* Contact & Socials */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <h4 className="text-xl font-semibold mb-4">Contact & Social</h4>
          <div className="flex items-center gap-2 mb-2">
            <MapPin className="w-5 h-5 text-amber-200" />
            <span>Atakumosa West, Osun State</span>
          </div>
          <div className="flex items-center gap-2 mb-4">
            <Mail className="w-5 h-5 text-amber-200" />
            <span>info@kajola-ijesa.org</span>
          </div>
          <div className="flex gap-4">
            <a href="#" className="hover:text-amber-200 transition-colors"><Facebook className="w-5 h-5" /></a>
            <a href="#" className="hover:text-amber-200 transition-colors"><Instagram className="w-5 h-5" /></a>
            <a href="#" className="hover:text-amber-200 transition-colors"><Twitter className="w-5 h-5" /></a>
          </div>
        </motion.div>
      </div>

      {/* Newsletter */}
      <motion.div
        className="mt-12 max-w-3xl mx-auto text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
      >
        <p className="mb-4 text-amber-100">Stay updated with the latest festivals, history, and community projects.</p>
        <form className="flex flex-col sm:flex-row gap-4 justify-center">
          <input
            type="email"
            placeholder="Your email address"
            className="px-4 py-2 rounded-full border border-amber-300 text-gray-900 focus:outline-none focus:ring-2 focus:ring-amber-400 w-full sm:w-auto"
          />
          <button
            type="submit"
            className="px-6 py-2 bg-amber-500 hover:bg-amber-600 rounded-full font-semibold transition-colors"
          >
            Subscribe
          </button>
        </form>
      </motion.div>

      {/* Footer Bottom */}
      <div className="mt-12 border-t border-amber-600/40 pt-6 text-center text-amber-200 text-sm flex flex-col sm:flex-row justify-center items-center gap-2">
        <span>© {new Date().getFullYear()} Kajola-Ijesa Community</span>
        <span className="hidden sm:inline">•</span>
        <span>Built with <Heart className="inline w-4 h-4 text-red-500" /> by Osomaalo</span>
      </div>
    </footer>
  );
}
