'use client'
import { motion } from 'framer-motion'
import { 
  Facebook, 
  Twitter, 
  Linkedin, 
  Instagram, 
  Youtube,
  MapPin,
  Phone,
  Mail,
  Heart
} from 'lucide-react'

const footerLinks = {
  product: {
    title: 'Product',
    links: [
      { label: 'Features', href: '#features' },
      { label: 'Pricing', href: '#pricing' },
      { label: 'Demo', href: '#demo' },
      { label: 'Integrations', href: '#' },
      { label: 'Mobile App', href: '#' }
    ]
  },
  solutions: {
    title: 'Solutions',
    links: [
      { label: 'Distributors', href: '#' },
      { label: 'Retailers', href: '#' },
      { label: 'Manufacturers', href: '#' },
      { label: 'FMCG', href: '#' },
      { label: 'Pharma', href: '#' }
    ]
  },
  resources: {
    title: 'Resources',
    links: [
      { label: 'Blog', href: '#' },
      { label: 'Help Center', href: '#' },
      { label: 'Tutorials', href: '#' },
      { label: 'API Docs', href: '#' },
      { label: 'GST Guide', href: '#' }
    ]
  },
  company: {
    title: 'Company',
    links: [
      { label: 'About Us', href: '#' },
      { label: 'Careers', href: '#' },
      { label: 'Partners', href: '#' },
      { label: 'Press', href: '#' },
      { label: 'Contact', href: '#' }
    ]
  }
}

const socialLinks = [
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Youtube, href: '#', label: 'YouTube' }
]

export default function Footer() {
  return (
    <footer className="relative pt-24 pb-8 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#D81B60]/30 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Main Footer Content */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-16">
          {/* Brand Column */}
          <div className="col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
            >
              {/* Logo */}
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-[#D81B60] to-[#ff6b9d] flex items-center justify-center">
                  <span className="text-xl font-bold">D</span>
                </div>
                <span className="text-2xl font-bold">Distropal</span>
              </div>
              
              <p className="text-gray-400 text-sm mb-6 max-w-xs">
                India&apos;s most trusted ERP solution for distributors, retailers, and manufacturers. 
                GST-compliant and built for scale.
              </p>

              {/* Contact Info */}
              <div className="space-y-3">
                <a href="#" className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors text-sm">
                  <MapPin className="w-4 h-4 text-[#D81B60]" />
                  Mumbai, Maharashtra, India
                </a>
                <a href="tel:+919876543210" className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors text-sm">
                  <Phone className="w-4 h-4 text-[#D81B60]" />
                  +91 98765 43210
                </a>
                <a href="mailto:hello@distropal.in" className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors text-sm">
                  <Mail className="w-4 h-4 text-[#D81B60]" />
                  hello@distropal.in
                </a>
              </div>

              {/* Social Links */}
              <div className="flex gap-3 mt-6">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    whileHover={{ scale: 1.1, y: -2 }}
                    className="w-10 h-10 glass rounded-full flex items-center justify-center hover:bg-[#D81B60]/20 transition-colors"
                    aria-label={social.label}
                  >
                    <social.icon className="w-4 h-4" />
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Link Columns */}
          {Object.values(footerLinks).map((section, index) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <h4 className="font-semibold mb-4 text-white">{section.title}</h4>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-gray-400 hover:text-[#D81B60] transition-colors text-sm"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Newsletter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="glass rounded-2xl p-6 md:p-8 mb-16"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h4 className="text-xl font-bold mb-2">Subscribe to our newsletter</h4>
              <p className="text-gray-400 text-sm">
                Get the latest updates, tips, and industry insights delivered to your inbox.
              </p>
            </div>
            <form className="flex w-full md:w-auto gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 md:w-64 px-4 py-3 bg-white/5 dark:bg-white/5 border border-white/10 dark:border-white/10 rounded-xl focus:outline-none focus:border-[#D81B60] transition-colors text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-500 text-sm"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 bg-gradient-to-r from-[#D81B60] to-[#c71a4f] rounded-xl font-semibold text-white text-sm whitespace-nowrap"
              >
                Subscribe
              </motion.button>
            </form>
          </div>
        </motion.div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-white/10">
          <p className="text-gray-500 text-sm text-center md:text-left">
            © {new Date().getFullYear()} Distropal. All rights reserved. Made with{' '}
            <Heart className="w-4 h-4 inline text-[#D81B60] fill-[#D81B60]" /> in India
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-gray-500 hover:text-white transition-colors text-sm">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-500 hover:text-white transition-colors text-sm">
              Terms of Service
            </a>
            <a href="#" className="text-gray-500 hover:text-white transition-colors text-sm">
              Refund Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}


