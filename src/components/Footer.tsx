import { Link } from 'react-router-dom'
import { Camera, MapPin, Phone, Clock } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a] border-t border-[#2d2d2d]">
      {/* CTA Section */}
      <div className="section-padding py-20 text-center">
        <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white mb-6">
          Ready to capture your story?
        </h2>
        <p className="text-[#bfbfbf] mb-8 max-w-xl mx-auto">
          Let us turn your precious moments into timeless memories. Get in touch today.
        </p>
        <Link
          to="/contact"
          className="inline-block px-10 py-4 bg-[#d8af72] text-[#0f0f0f] font-medium rounded transition-all duration-300 hover:bg-[#c09555] hover:scale-105"
        >
          Get In Touch
        </Link>
      </div>

      {/* Main Footer */}
      <div className="border-t border-[#2d2d2d]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* Brand */}
            <div>
              <Link to="/" className="flex items-center gap-2 mb-6">
                <Camera className="w-6 h-6 text-[#d8af72]" />
                <span className="font-serif text-xl font-medium text-[#d8af72]">
                  ROYAL STUDIO
                </span>
              </Link>
              <p className="text-[#bfbfbf] text-sm leading-relaxed mb-6">
                Professional Photography & Videography Studio based in the heart of RT Nagar, Bengaluru. Capturing life's precious moments with artistry and care.
              </p>
              <div className="flex gap-4">
                <a href="#" aria-label="Instagram" className="w-10 h-10 rounded-full border border-[#2d2d2d] flex items-center justify-center text-[#bfbfbf] hover:text-[#d8af72] hover:border-[#d8af72] transition-all duration-300">
                  📷
                </a>
                <a href="#" aria-label="Facebook" className="w-10 h-10 rounded-full border border-[#2d2d2d] flex items-center justify-center text-[#bfbfbf] hover:text-[#d8af72] hover:border-[#d8af72] transition-all duration-300">
                  📘
                </a>
                <a href="#" aria-label="YouTube" className="w-10 h-10 rounded-full border border-[#2d2d2d] flex items-center justify-center text-[#bfbfbf] hover:text-[#d8af72] hover:border-[#d8af72] transition-all duration-300">
                  ▶️
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-serif text-lg text-white mb-6">Quick Links</h4>
              <ul className="space-y-3">
                {[
                  { path: '/', label: 'Home' },
                  { path: '/gallery', label: 'Gallery' },
                  { path: '/services', label: 'Services' },
                  { path: '/about', label: 'About' },
                  { path: '/contact', label: 'Contact' },
                ].map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="text-[#bfbfbf] text-sm hover:text-[#d8af72] transition-colors duration-300"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="font-serif text-lg text-white mb-6">Our Services</h4>
              <ul className="space-y-3 text-[#bfbfbf] text-sm">
                <li>Wedding Photography</li>
                <li>Candid Photography</li>
                <li>Cinematic Videography</li>
                <li>Birthday Shoots</li>
                <li>Baby Shower</li>
                <li>Portrait Studio</li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="font-serif text-lg text-white mb-6">Contact Us</h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3 text-[#bfbfbf] text-sm">
                  <MapPin className="w-4 h-4 text-[#d8af72] mt-0.5 shrink-0" />
                  <span>10, 5th Cross, Acharya College Main Road, RT Nagar, Bengaluru – 560032</span>
                </li>
                <li className="flex items-center gap-3 text-[#bfbfbf] text-sm">
                  <Phone className="w-4 h-4 text-[#d8af72] shrink-0" />
                  <span>+91 78480 08898</span>
                </li>
                <li className="flex items-center gap-3 text-[#bfbfbf] text-sm">
                  <Clock className="w-4 h-4 text-[#d8af72] shrink-0" />
                  <span>Open Daily · Closes 10 PM</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-[#2d2d2d]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-[#bfbfbf] text-sm">
              © 2025 Royal Studio Photography & Videography. All rights reserved.
            </p>
            <p className="text-[#666] text-xs">
              True Moments. True Emotions.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
