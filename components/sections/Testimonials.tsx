'use client'
import { motion } from 'framer-motion'
import Marquee from 'react-fast-marquee'
import { FadeIn } from '@/components/animations/FadeIn'
import { GradientText } from '@/components/ui/GradientText'
import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Rajesh Sharma',
    role: 'Owner, Sharma Trading Co.',
    location: 'Mumbai, Maharashtra',
    image: '👨‍💼',
    rating: 5,
    quote: 'Distropal ne hamari billing speed 3x badha di. GST filing ab bahut easy ho gaya hai. Best investment for our business!',
    stats: '₹2Cr+ monthly sales managed'
  },
  {
    name: 'Priya Patel',
    role: 'Director, Gujarat Distributors',
    location: 'Ahmedabad, Gujarat',
    image: '👩‍💼',
    rating: 5,
    quote: 'Managing 50+ dealers across Gujarat was a nightmare. Distropal made it simple. Their support team is amazing!',
    stats: '50+ dealers managed'
  },
  {
    name: 'Amit Kumar',
    role: 'MD, Kumar FMCG',
    location: 'Delhi NCR',
    image: '👨‍💼',
    rating: 5,
    quote: 'We switched from Tally to Distropal. The transition was smooth and we saw 40% improvement in efficiency within 2 months.',
    stats: '40% efficiency boost'
  },
  {
    name: 'Sunita Reddy',
    role: 'Owner, Reddy Retail Chain',
    location: 'Hyderabad, Telangana',
    image: '👩‍💼',
    rating: 5,
    quote: 'The mobile app is fantastic! I can check my business from anywhere. Real-time updates keep me informed 24/7.',
    stats: '15 stores connected'
  },
  {
    name: 'Mohammed Farhan',
    role: 'CEO, Farhan Enterprises',
    location: 'Bangalore, Karnataka',
    image: '👨‍💼',
    rating: 5,
    quote: 'Inventory management across 3 godowns is now effortless. Auto reorder alerts have reduced our stockouts by 80%.',
    stats: '80% fewer stockouts'
  },
  {
    name: 'Kavitha Nair',
    role: 'Partner, Kerala Wholesale',
    location: 'Kochi, Kerala',
    image: '👩‍💼',
    rating: 5,
    quote: 'The reports are so detailed! My CA loves the export feature. GST filing takes just 10 minutes now.',
    stats: '10 min GST filing'
  },
  {
    name: 'Vikram Singh',
    role: 'Owner, Singh Brothers',
    location: 'Jaipur, Rajasthan',
    image: '👨‍💼',
    rating: 5,
    quote: 'Hindi interface makes it easy for my staff to use. Training time reduced from weeks to just 2 days!',
    stats: '2 days training'
  },
  {
    name: 'Deepa Menon',
    role: 'Director, Menon Distributors',
    location: 'Chennai, Tamil Nadu',
    image: '👩‍💼',
    rating: 5,
    quote: 'Customer credit management feature saved us from bad debts. We now have complete visibility of receivables.',
    stats: '₹15L bad debt prevented'
  }
]

const companyLogos = [
  'Haldiram\'s', 'MDH Masala', 'Patanjali', 'Amul', 'Britannia',
  'Parle', 'Dabur', 'Marico', 'Godrej', 'ITC', 'Nestle', 'HUL'
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 gradient-mesh opacity-30" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#D81B60]/50 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <FadeIn className="text-center mb-16">
          <span className="text-[#D81B60] font-semibold text-sm uppercase tracking-wider">
            Testimonials
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6">
            Loved by <GradientText>Indian Businesses</GradientText>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            See what our customers say about transforming their business with Distropal
          </p>
        </FadeIn>

        {/* Testimonials Marquee */}
        <div className="mb-16">
          <Marquee
            gradient={true}
            gradientColor="var(--background-start)"
            gradientWidth={100}
            speed={30}
            pauseOnHover={true}
          >
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.02, y: -5 }}
                className="glass rounded-2xl p-6 mx-4 w-[350px] flex-shrink-0"
              >
                {/* Quote Icon */}
                <Quote className="w-8 h-8 text-[#D81B60]/30 mb-4" />
                
                {/* Rating */}
                <div className="flex gap-1 mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-gray-700 dark:text-gray-300 text-sm mb-4 leading-relaxed italic">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>

                {/* Stats Badge */}
                <div className="inline-block bg-[#D81B60]/20 text-[#D81B60] text-xs px-3 py-1 rounded-full mb-4">
                  {testimonial.stats}
                </div>

                {/* Author */}
                <div className="flex items-center gap-3 pt-4 border-t border-gray-200 dark:border-white/10">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#D81B60] to-[#ff6b9d] flex items-center justify-center text-2xl">
                    {testimonial.image}
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-gray-900 dark:text-white">{testimonial.name}</p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">{testimonial.role}</p>
                    <p className="text-xs text-[#D81B60]">{testimonial.location}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </Marquee>
        </div>

        {/* Second Row - Reverse Direction */}
        <div className="mb-16">
          <Marquee
            gradient={true}
            gradientColor="var(--background-start)"
            gradientWidth={100}
            speed={25}
            direction="right"
            pauseOnHover={true}
          >
            {[...testimonials].reverse().map((testimonial, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.02, y: -5 }}
                className="glass rounded-2xl p-6 mx-4 w-[350px] flex-shrink-0"
              >
                <Quote className="w-8 h-8 text-[#D81B60]/30 mb-4" />
                
                <div className="flex gap-1 mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                  ))}
                </div>

                <p className="text-gray-700 dark:text-gray-300 text-sm mb-4 leading-relaxed italic">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>

                <div className="inline-block bg-[#D81B60]/20 text-[#D81B60] text-xs px-3 py-1 rounded-full mb-4">
                  {testimonial.stats}
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-gray-200 dark:border-white/10">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#D81B60] to-[#ff6b9d] flex items-center justify-center text-2xl">
                    {testimonial.image}
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-gray-900 dark:text-white">{testimonial.name}</p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">{testimonial.role}</p>
                    <p className="text-xs text-[#D81B60]">{testimonial.location}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </Marquee>
        </div>

        {/* Company Logos */}
        <FadeIn delay={0.3}>
          <div className="glass rounded-2xl p-8">
            <p className="text-center text-gray-600 dark:text-gray-400 mb-6 text-sm uppercase tracking-wider">
              Trusted by distributors of leading Indian brands
            </p>
            <Marquee
              gradient={true}
              gradientColor="var(--background-start)"
              gradientWidth={50}
              speed={40}
            >
              {companyLogos.map((logo, index) => (
                <div
                  key={index}
                  className="mx-8 text-xl md:text-2xl font-bold text-gray-700 dark:text-gray-500 hover:text-gray-900 dark:hover:text-white transition-colors cursor-pointer"
                >
                  {logo}
                </div>
              ))}
            </Marquee>
          </div>
        </FadeIn>

        {/* CTA */}
        <FadeIn delay={0.4} className="text-center mt-12">
          <p className="text-gray-600 dark:text-gray-400 mb-4">Join 10,000+ happy businesses</p>
          <div className="flex items-center justify-center gap-2">
            <div className="flex -space-x-3">
              {['👨‍💼', '👩‍💼', '👨‍💼', '👩‍💼', '👨‍💼'].map((emoji, i) => (
                <div
                  key={i}
                  className="w-10 h-10 rounded-full bg-gradient-to-r from-[#D81B60] to-[#ff6b9d] flex items-center justify-center text-lg border-2 border-white dark:border-[#0a0a0f]"
                >
                  {emoji}
                </div>
              ))}
            </div>
            <div className="flex items-center gap-1 ml-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-yellow-500 text-yellow-500" />
              ))}
              <span className="text-sm text-gray-600 dark:text-gray-400 ml-1">4.8/5 rating</span>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}


