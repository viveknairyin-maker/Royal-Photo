import { useState, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  MapPin,
  Phone,
  Clock,
  Instagram,
  Facebook,
  Youtube,
  Send,
  CheckCircle,
} from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const serviceOptions = [
  'Wedding Photography & Videography',
  'Birthday Photo Shoot',
  'Baby Shower',
  'School Group Photos',
  'School Function Photos & Videography',
  'Naming Ceremony',
  'Half Saree Ceremony',
  'Company Photo Shoot',
  'Candid Photography',
  'Cinematic Videography',
  'All Types of Function Photography & Videography',
  'Passport Size Photos',
  'Rapid Photo & Quick Printouts',
  'Portrait / Studio Shoot',
]

export default function Contact() {
  const heroRef = useRef<HTMLDivElement>(null)
  const formRef = useRef<HTMLDivElement>(null)
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    message: '',
    eventDate: '',
  })

  useEffect(() => {
    if (!heroRef.current) return
    const ctx = gsap.context(() => {
      gsap.from('.contact-hero-text', {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
      })
    }, heroRef)
    return () => ctx.revert()
  }, [])

  useEffect(() => {
    if (!formRef.current) return
    const ctx = gsap.context(() => {
      gsap.from('.contact-left', {
        scrollTrigger: {
          trigger: '.contact-left',
          start: 'top bottom-=100',
          toggleActions: 'play none none none',
        },
        x: -40,
        opacity: 0,
        duration: 0.8,
        ease: 'power2.out',
      })
      gsap.from('.contact-right', {
        scrollTrigger: {
          trigger: '.contact-right',
          start: 'top bottom-=100',
          toggleActions: 'play none none none',
        },
        x: 40,
        opacity: 0,
        duration: 0.8,
        ease: 'power2.out',
      })
    }, formRef)
    return () => ctx.revert()
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({
        name: '',
        phone: '',
        email: '',
        service: '',
        message: '',
        eventDate: '',
      })
    }, 3000)
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  return (
    <>
      {/* Hero */}
      <section
        ref={heroRef}
        className="relative min-h-[40vh] flex items-center justify-center pt-20"
      >
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-[#0f0f0f] via-[#0f0f0f] to-[#0f0f0f]" />
        </div>
        <div className="contact-hero-text relative z-10 text-center px-4">
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl text-white mb-4">
            Get In Touch
          </h1>
          <p className="text-[#bfbfbf] text-lg max-w-xl mx-auto">
            We'd love to hear from you. Let's discuss your next project.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section ref={formRef} className="py-24 md:py-32 bg-[#0f0f0f]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Left Column - Contact Info */}
            <div className="contact-left">
              <h2 className="font-serif text-3xl md:text-4xl text-white mb-2">
                Contact Information
              </h2>
              <p className="text-[#bfbfbf] mb-10">
                Reach out to us for bookings and inquiries
              </p>

              <div className="space-y-8 mb-10">
                {/* Address */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#d8af72]/10 flex items-center justify-center text-[#d8af72] shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-white font-medium mb-1">Visit Us</h4>
                    <p className="text-[#bfbfbf] text-sm leading-relaxed">
                      10, 5th Cross, Acharya College Main Road,<br />
                      Bhuvaneshwari Nagar, RT Nagar,<br />
                      Bengaluru – 560032
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#d8af72]/10 flex items-center justify-center text-[#d8af72] shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-white font-medium mb-1">Call Us</h4>
                    <p className="text-[#bfbfbf] text-sm">+91 78480 08898</p>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#d8af72]/10 flex items-center justify-center text-[#d8af72] shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-white font-medium mb-1">Working Hours</h4>
                    <p className="text-[#bfbfbf] text-sm">Open Daily · Closes 10 PM</p>
                  </div>
                </div>
              </div>

              {/* Social Media */}
              <div>
                <h4 className="text-white font-medium mb-4">Follow Us</h4>
                <div className="flex gap-4">
                  <a
                    href="#"
                    className="w-12 h-12 rounded-full border border-[#2d2d2d] flex items-center justify-center text-[#bfbfbf] hover:text-[#d8af72] hover:border-[#d8af72] transition-all duration-300"
                  >
                    <Instagram className="w-5 h-5" />
                  </a>
                  <a
                    href="#"
                    className="w-12 h-12 rounded-full border border-[#2d2d2d] flex items-center justify-center text-[#bfbfbf] hover:text-[#d8af72] hover:border-[#d8af72] transition-all duration-300"
                  >
                    <Facebook className="w-5 h-5" />
                  </a>
                  <a
                    href="#"
                    className="w-12 h-12 rounded-full border border-[#2d2d2d] flex items-center justify-center text-[#bfbfbf] hover:text-[#d8af72] hover:border-[#d8af72] transition-all duration-300"
                  >
                    <Youtube className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column - Form */}
            <div className="contact-right">
              <div className="bg-[#161616] rounded-xl p-8 border border-[#2d2d2d]">
                {submitted ? (
                  <div className="text-center py-12">
                    <CheckCircle className="w-16 h-16 text-[#d8af72] mx-auto mb-4" />
                    <h3 className="font-serif text-2xl text-white mb-2">
                      Thank You!
                    </h3>
                    <p className="text-[#bfbfbf]">
                      Thank you! We'll get back to you shortly.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <label className="block text-[#bfbfbf] text-sm mb-2">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-[#0f0f0f] border border-[#2d2d2d] rounded text-white placeholder-[#666] focus:border-[#d8af72] focus:outline-none transition-colors"
                        placeholder="Enter your full name"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-[#bfbfbf] text-sm mb-2">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 bg-[#0f0f0f] border border-[#2d2d2d] rounded text-white placeholder-[#666] focus:border-[#d8af72] focus:outline-none transition-colors"
                          placeholder="+91 ..."
                        />
                      </div>
                      <div>
                        <label className="block text-[#bfbfbf] text-sm mb-2">
                          Email
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-[#0f0f0f] border border-[#2d2d2d] rounded text-white placeholder-[#666] focus:border-[#d8af72] focus:outline-none transition-colors"
                          placeholder="your@email.com"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-[#bfbfbf] text-sm mb-2">
                          Service Interested In *
                        </label>
                        <select
                          name="service"
                          value={formData.service}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 bg-[#0f0f0f] border border-[#2d2d2d] rounded text-white focus:border-[#d8af72] focus:outline-none transition-colors appearance-none cursor-pointer"
                        >
                          <option value="">Select a service</option>
                          {serviceOptions.map((option, i) => (
                            <option key={i} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-[#bfbfbf] text-sm mb-2">
                          Date of Event
                        </label>
                        <input
                          type="date"
                          name="eventDate"
                          value={formData.eventDate}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-[#0f0f0f] border border-[#2d2d2d] rounded text-white focus:border-[#d8af72] focus:outline-none transition-colors cursor-pointer"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[#bfbfbf] text-sm mb-2">
                        Message
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={4}
                        className="w-full px-4 py-3 bg-[#0f0f0f] border border-[#2d2d2d] rounded text-white placeholder-[#666] focus:border-[#d8af72] focus:outline-none transition-colors resize-none"
                        placeholder="Tell us more about your event..."
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-4 bg-[#d8af72] text-[#0f0f0f] font-medium rounded flex items-center justify-center gap-2 hover:bg-[#c09555] transition-all duration-300"
                    >
                      <Send className="w-4 h-4" />
                      Send Enquiry
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Google Map */}
      <section className="h-[400px] bg-[#0a0a0a]">
        <iframe
          src="https://maps.google.com/maps?q=Royal+Studio+Photography+RT+Nagar+Bengaluru&output=embed"
          width="100%"
          height="400"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          title="Royal Studio Location"
        />
      </section>
    </>
  )
}
