'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { FadeIn } from '@/components/animations/FadeIn'
import { Button } from '@/components/ui/Button'
import { GradientText } from '@/components/ui/GradientText'
import { 
  ArrowRight, 
  Check, 
  Sparkles,
  Phone,
  Mail,
  MessageCircle
} from 'lucide-react'

const benefits = [
  '14-day free trial',
  'No credit card required',
  'Full feature access',
  'Free onboarding support',
  'Cancel anytime'
]

export default function CTA() {
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    setSubmitted(true)
  }

  return (
    <section id="cta" className="py-24 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#D81B60]/10 via-[#D81B60]/5 to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#D81B60]/20 rounded-full blur-[200px]" />
      
      {/* Floating Elements */}
      <motion.div
        animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
        className="absolute top-20 left-20 w-20 h-20 glass rounded-2xl hidden lg:block"
      />
      <motion.div
        animate={{ y: [0, 20, 0], rotate: [0, -5, 0] }}
        transition={{ duration: 5, repeat: Infinity, delay: 1 }}
        className="absolute bottom-20 right-20 w-16 h-16 glass rounded-full hidden lg:block"
      />
      <motion.div
        animate={{ y: [0, 15, 0] }}
        transition={{ duration: 4, repeat: Infinity, delay: 0.5 }}
        className="absolute top-40 right-40 w-12 h-12 bg-[#D81B60]/30 rounded-xl hidden lg:block"
      />

      <div className="relative z-10 max-w-5xl mx-auto px-6">
        <FadeIn>
          <div className="glass rounded-3xl p-8 md:p-12 glow-box text-center">
            {/* Badge */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-[#D81B60]/20 px-4 py-2 rounded-full mb-6"
            >
              <Sparkles className="w-4 h-4 text-[#D81B60]" />
              <span className="text-sm font-medium">Limited Time Offer</span>
            </motion.div>

            {/* Headline */}
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Ready to Transform
              <br />
              <GradientText>Your Business?</GradientText>
            </h2>

            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-8">
              Join 10,000+ Indian businesses already using Distropal. 
              Start your free trial today and see the difference.
            </p>

            {/* Benefits */}
            <div className="flex flex-wrap justify-center gap-4 mb-10">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={benefit}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="flex items-center gap-2"
                >
                  <div className="w-5 h-5 rounded-full bg-green-500/20 flex items-center justify-center">
                    <Check className="w-3 h-3 text-green-400" />
                  </div>
                  <span className="text-sm text-gray-700 dark:text-gray-300">{benefit}</span>
                </motion.div>
              ))}
            </div>

            {/* Form */}
            {!submitted ? (
              <motion.form
                onSubmit={handleSubmit}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="max-w-xl mx-auto"
              >
                <div className="flex flex-col sm:flex-row gap-3 mb-4">
                  <div className="flex-1 relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                    <input
                      type="email"
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-12 pr-4 py-4 bg-white/5 dark:bg-white/5 border border-white/10 dark:border-white/10 rounded-xl focus:outline-none focus:border-[#D81B60] transition-colors text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-500"
                      required
                    />
                  </div>
                  <div className="flex-1 relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                    <input
                      type="tel"
                      placeholder="Phone number"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full pl-12 pr-4 py-4 bg-white/5 dark:bg-white/5 border border-white/10 dark:border-white/10 rounded-xl focus:outline-none focus:border-[#D81B60] transition-colors text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-500"
                      required
                    />
                  </div>
                </div>
                <Button variant="primary" size="lg" className="w-full sm:w-auto">
                  Start Free Trial
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </motion.form>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-green-500/20 border border-green-500/30 rounded-xl p-6 max-w-md mx-auto"
              >
                <div className="w-16 h-16 rounded-full bg-green-500 flex items-center justify-center mx-auto mb-4">
                  <Check className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">धन्यवाद! Thank You!</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Our team will contact you within 24 hours to set up your free trial.
                </p>
              </motion.div>
            )}

            {/* Alternative Contact */}
            <div className="mt-10 pt-8 border-t border-white/10">
              <p className="text-gray-500 text-sm mb-4">Or reach out directly</p>
              <div className="flex flex-wrap justify-center gap-4">
                <motion.a
                  href="tel:+919876543210"
                  whileHover={{ scale: 1.05 }}
                  className="flex items-center gap-2 glass px-4 py-2 rounded-full text-sm dark:text-white text-gray-900 hover:bg-white/10 transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#D81B60]" />
                  +91 98765 43210
                </motion.a>
                <motion.a
                  href="https://wa.me/919876543210"
                  whileHover={{ scale: 1.05 }}
                  className="flex items-center gap-2 bg-green-500/20 px-4 py-2 rounded-full text-sm dark:text-white text-gray-900 hover:bg-green-500/30 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-green-400" />
                  WhatsApp Us
                </motion.a>
                <motion.a
                  href="mailto:hello@distropal.in"
                  whileHover={{ scale: 1.05 }}
                  className="flex items-center gap-2 glass px-4 py-2 rounded-full text-sm dark:text-white text-gray-900 hover:bg-white/10 transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#D81B60]" />
                  hello@distropal.in
                </motion.a>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}


