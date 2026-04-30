import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  Heart,
  Camera,
  Video,
  Calendar,
  Baby,
  PartyPopper,
  Image,
  Sparkles,
  Building2,
  GraduationCap,
  Palette,
  Clock,
  Shield,
} from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const imageSrc = (fileName: string) => `/images/${encodeURIComponent(fileName)}`

const services = [
  {
    icon: <Heart className="w-8 h-8" />,
    title: 'Wedding Photography & Videography',
    desc: 'From the first look to the final farewell, we capture every emotion, ritual, and celebration of your special day. Our team specializes in both traditional and contemporary wedding photography styles.',
    image: imageSrc('2024-03-17.jpg'),
    features: ['Full day coverage', 'Multiple photographers', 'Candid & posed shots', 'Same-day edits'],
  },
  {
    icon: <Camera className="w-8 h-8" />,
    title: 'Candid Photography',
    desc: 'Natural, unposed moments that tell the real story of your event. We blend into the background to capture genuine emotions and spontaneous interactions.',
    image: imageSrc('2024-03-17 (3).jpg'),
    features: ['Unobtrusive coverage', 'Emotion-focused', 'Storytelling approach', 'Quick delivery'],
  },
  {
    icon: <Video className="w-8 h-8" />,
    title: 'Cinematic Videography',
    desc: 'Hollywood-style films that bring your memories to life. Using state-of-the-art equipment, we create cinematic wedding films and event videos.',
    image: imageSrc('2024-03-17 (10).jpg'),
    features: ['4K quality', 'Drone footage', 'Professional editing', 'Color grading'],
  },
  {
    icon: <PartyPopper className="w-8 h-8" />,
    title: 'Birthday Photo Shoot',
    desc: 'Fun, vibrant coverage of birthday celebrations for all ages. From smash cakes for little ones to milestone celebrations for adults.',
    image: imageSrc('2024-03-17 (13).jpg'),
    features: ['Themed setups', 'Props included', 'Instant prints available', 'Digital gallery'],
  },
  {
    icon: <Baby className="w-8 h-8" />,
    title: 'Baby Shower',
    desc: 'Tender moments of joy as you celebrate the arrival of your little one. We create beautiful memories of this special milestone.',
    image: imageSrc('2024-03-17 (7).jpg'),
    features: ['Gentle approach', 'Family portraits', 'Detail shots', 'Soft lighting'],
  },
  {
    icon: <Calendar className="w-8 h-8" />,
    title: 'Naming Ceremony',
    desc: 'Sacred traditions and family blessings preserved forever. We document these intimate family moments with respect and artistry.',
    image: imageSrc('2024-03-17 (12).jpg'),
    features: ['Traditional coverage', 'Family group shots', 'Ritual documentation', 'Custom album'],
  },
  {
    icon: <GraduationCap className="w-8 h-8" />,
    title: 'School Group Photos',
    desc: 'Organized, efficient group photography for schools and educational institutions. Quick turnaround with professional results.',
    image: imageSrc('2025-09-05.jpg'),
    features: ['Organized sessions', 'Class composites', 'Individual portraits', 'Digital delivery'],
  },
  {
    icon: <Video className="w-8 h-8" />,
    title: 'School Function Photos & Videography',
    desc: 'Complete coverage of annual days, sports meets, and cultural events. We capture the energy and excitement of school functions.',
    image: imageSrc('2025-09-05 (1).jpg'),
    features: ['Stage coverage', 'Backstage moments', 'Highlight videos', 'Photo booths'],
  },
  {
    icon: <Palette className="w-8 h-8" />,
    title: 'Half Saree Ceremony',
    desc: 'Traditional coming-of-age ceremonies documented with cultural sensitivity and beautiful compositions.',
    image: imageSrc('2025-09-05 (2).jpg'),
    features: ['Traditional focus', 'Family coverage', 'Detail shots', 'Cultural sensitivity'],
  },
  {
    icon: <Building2 className="w-8 h-8" />,
    title: 'Company Photo Shoot',
    desc: 'Professional corporate photography for teams, executives, and office environments. Perfect for websites and annual reports.',
    image: imageSrc('2025-09-05 (3).jpg'),
    features: ['Headshots', 'Team photos', 'Office interiors', 'LinkedIn ready'],
  },
  {
    icon: <Image className="w-8 h-8" />,
    title: 'Passport Size Photos',
    desc: 'Professional, compliant passport and ID photographs. Quick service with guaranteed acceptance.',
    image: imageSrc('2026-02-06.jpg'),
    features: ['All sizes available', 'Instant prints', 'Government compliant', 'Digital copies'],
  },
  {
    icon: <Sparkles className="w-8 h-8" />,
    title: 'Portrait / Studio Shoot',
    desc: 'Classic and contemporary portraits in our fully equipped professional studio. Perfect for individuals, couples, and families.',
    image: imageSrc('unnamed.jpg'),
    features: ['Professional lighting', 'Multiple backdrops', 'Wardrobe changes', 'Retouching included'],
  },
]

const whyChooseUs = [
  {
    icon: <Camera className="w-6 h-6" />,
    title: 'Professional Equipment',
    desc: 'Latest cameras, lenses, and lighting gear',
  },
  {
    icon: <Video className="w-6 h-6" />,
    title: 'Cinematic Quality',
    desc: 'Hollywood-style production value',
  },
  {
    icon: <Clock className="w-6 h-6" />,
    title: 'On-Time Delivery',
    desc: 'We respect your time and deadlines',
  },
  {
    icon: <Shield className="w-6 h-6" />,
    title: 'Friendly & Professional Team',
    desc: 'Making you comfortable is our priority',
  },
]

export default function Services() {
  const heroRef = useRef<HTMLDivElement>(null)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!heroRef.current) return
    const ctx = gsap.context(() => {
      gsap.from('.services-hero-text', {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
      })
    }, heroRef)
    return () => ctx.revert()
  }, [])

  useEffect(() => {
    if (!sectionRef.current) return
    const cards = sectionRef.current.querySelectorAll('.service-detail-card')
    const ctx = gsap.context(() => {
      cards.forEach((card, index) => {
        gsap.from(card, {
          scrollTrigger: {
            trigger: card,
            start: 'top bottom-=50',
            toggleActions: 'play none none none',
          },
          y: 50,
          opacity: 0,
          duration: 0.7,
          delay: (index % 3) * 0.1,
          ease: 'power2.out',
        })
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <>
      {/* Hero */}
      <section
        ref={heroRef}
        className="relative min-h-[50vh] flex items-center justify-center pt-20"
      >
        <div className="absolute inset-0 z-0">
          {/* 📸 REPLACE IMAGE: Services hero background — cinematic service showcase, suggested ratio 16:9 landscape */}
          <img
            src={imageSrc('hero-bg.png')}
            data-replace="services-hero-banner"
            alt=""
            className="w-full h-auto"
          />
          <div className="absolute inset-0 bg-[#0f0f0f]/80" />
        </div>
        <div className="services-hero-text relative z-10 text-center px-4">
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl text-white mb-4">
            What We Offer
          </h1>
          <p className="text-[#bfbfbf] text-lg max-w-xl mx-auto">
            Comprehensive photography and videography services tailored to your needs
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section ref={sectionRef} className="py-24 md:py-32 bg-[#0f0f0f]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <div
                key={i}
                className="service-detail-card bg-[#161616] rounded-lg overflow-hidden group hover:-translate-y-2 transition-all duration-300 border border-[#2d2d2d] hover:border-[#d8af72]/30"
              >
                {/* Image */}
                <div className="relative overflow-hidden">
                  {/* 📸 REPLACE IMAGE: Service card visual — representative shot for this service, suggested ratio 16:10 landscape */}
                  <img
                    src={service.image}
                    data-replace={`services-card-${i + 1}`}
                    alt={service.title}
                    className="w-full h-auto transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#161616] to-transparent" />
                  <div className="absolute bottom-4 left-4 w-12 h-12 rounded-full bg-[#d8af72] flex items-center justify-center text-[#0f0f0f]">
                    {service.icon}
                  </div>
                </div>
                {/* Content */}
                <div className="p-6">
                  <h3 className="font-serif text-xl text-white mb-3">{service.title}</h3>
                  <p className="text-[#bfbfbf] text-sm leading-relaxed mb-4">{service.desc}</p>
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, j) => (
                      <li key={j} className="flex items-center gap-2 text-[#bfbfbf] text-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#d8af72]" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/contact"
                    className="text-[#d8af72] text-sm font-medium hover:text-[#f0dfa8] transition-colors duration-300"
                  >
                    Book This Service →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 md:py-32 bg-[#0a0a0a] border-t border-[#2d2d2d]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl text-white mb-4">
              Why Choose Us
            </h2>
            <div className="gold-line mb-4" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUs.map((item, i) => (
              <div
                key={i}
                className="text-center p-6 bg-[#161616] rounded-lg border border-[#2d2d2d]"
              >
                <div className="w-14 h-14 rounded-full bg-[#d8af72]/10 flex items-center justify-center text-[#d8af72] mx-auto mb-4">
                  {item.icon}
                </div>
                <h3 className="font-serif text-lg text-white mb-2">{item.title}</h3>
                <p className="text-[#bfbfbf] text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
