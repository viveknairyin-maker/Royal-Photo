import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  Star,
  Heart,
  Camera,
  Video,
  Calendar,
  Baby,
  Sparkles,
  PartyPopper,
  Image,
} from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const homeGalleryImages = [
  '2024-03-17.jpg',
  '2024-03-17 (1).jpg',
  '2024-03-17 (2).jpg',
  '2024-03-17 (3).jpg',
  '2024-03-17 (4).jpg',
  '2024-03-17 (5).jpg',
  '2024-03-17 (6).jpg',
  '2024-03-17 (7).jpg',
  '2024-03-17 (8).jpg',
  '2024-03-17 (9).jpg',
  '2024-03-17 (10).jpg',
  '2024-03-17 (11).jpg',
  '2024-03-17 (12).jpg',
  '2024-03-17 (13).jpg',
  '2024-03-17 (14).jpg',
  '2024-05-24.jpg',
  '2025-09-05.jpg',
  '2025-09-05 (1).jpg',
  '2025-09-05 (2).jpg',
  '2025-09-05 (3).jpg',
  '2025-09-05 (4).jpg',
  '2025-09-05 (5).jpg',
  '2025-09-05 (6).jpg',
  '2025-09-05 (7).jpg',
]

const imageSrc = (fileName: string) => `/images/${encodeURIComponent(fileName)}`

/* ─── Hero Section ─── */
function Hero() {
  const heroRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!textRef.current) return
    const ctx = gsap.context(() => {
      gsap.from('.hero-title', {
        y: 60,
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out',
        delay: 0.3,
      })
      gsap.from('.hero-subtitle', {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        delay: 0.6,
      })
      gsap.from('.hero-cta', {
        y: 30,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        delay: 0.9,
      })
    }, heroRef)
    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={heroRef}
      className="relative flex h-[100svh] min-h-[100svh] items-center justify-center overflow-hidden box-border pt-[70px] pb-10 md:min-h-screen md:h-auto md:items-end md:pt-0 md:pb-32"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        {/* 📸 REPLACE IMAGE: Hero background — full-screen cinematic studio or wedding scene, suggested ratio 16:9 landscape */}
        <img
          src={imageSrc('hero-bg.png')}
          data-replace="home-hero-banner"
          alt=""
          className="w-full h-auto"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f0f] via-[#0f0f0f]/70 to-[#0f0f0f]/40" />
      </div>

      {/* Content */}
      <div
        ref={textRef}
        className="relative z-10 mx-auto my-auto flex max-w-5xl flex-col items-center text-center px-4 sm:px-6"
      >
        <h1 className="hero-title font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-white leading-none mb-6">
          Capturing Your Most<br />
          <span className="text-[#d8af72]">Precious Moments</span>
        </h1>
        <p className="hero-subtitle text-[#bfbfbf] text-lg md:text-xl max-w-2xl mx-auto mb-10">
          Professional Photography & Videography Studio based in Bengaluru.
          We transform fleeting moments into timeless memories.
        </p>
        <div className="hero-cta flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/gallery" className="btn-primary">
            View Our Work
          </Link>
          <Link to="/contact" className="btn-outline">
            Book a Session
          </Link>
        </div>
      </div>
    </section>
  )
}

/* ─── Moments Mosaic Section ─── */
function MomentsMosaic() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)

  const images = Array.from({ length: 24 }, (_, i) => ({
    src: imageSrc(homeGalleryImages[i]),
    alt: `Portfolio image ${i + 1}`,
  }))

  useEffect(() => {
    if (!sectionRef.current || !gridRef.current) return

    const items = gridRef.current.querySelectorAll('.mosaic-item')
    const ctx = gsap.context(() => {
      items.forEach((item, index) => {
        gsap.from(item, {
          scrollTrigger: {
            trigger: item,
            start: 'top bottom-=100',
            toggleActions: 'play none none none',
          },
          y: 60,
          opacity: 0,
          duration: 0.8,
          delay: (index % 4) * 0.1,
          ease: 'power2.out',
        })
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="py-24 md:py-32 bg-[#0f0f0f]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white mb-4">
            Moments That Last Forever
          </h2>
          <div className="gold-line mb-4" />
          <p className="text-[#bfbfbf] max-w-xl mx-auto">
            A glimpse into the beautiful moments we've had the privilege to capture.
          </p>
        </div>

        {/* Masonry Grid */}
        <div
          ref={gridRef}
          className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4"
        >
          {images.map((img, i) => (
            <div
              key={i}
              className="mosaic-item break-inside-avoid relative group overflow-hidden rounded-lg cursor-pointer"
            >
              {/* 📸 REPLACE IMAGE: Home mosaic gallery tile — candid or event moment, suggested ratio 3:4 portrait (mixed ratios allowed) */}
              <img
                src={img.src}
                data-replace={`home-mosaic-${i + 1}`}
                alt={img.alt}
                className="w-full h-auto transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-[#d8af72]/0 group-hover:bg-[#d8af72]/20 transition-all duration-500" />
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/gallery" className="btn-outline">
            View Full Gallery
          </Link>
        </div>
      </div>
    </section>
  )
}

/* ─── Services Section ─── */
function Services() {
  const sectionRef = useRef<HTMLDivElement>(null)

  const services = [
    {
      icon: <Heart className="w-6 h-6" />,
      title: 'Wedding Photography',
      desc: 'Capturing every emotion, ritual, and celebration of your special day with artistry.',
    },
    {
      icon: <Camera className="w-6 h-6" />,
      title: 'Candid Photography',
      desc: 'Natural, unposed moments that tell the real story of your event.',
    },
    {
      icon: <Video className="w-6 h-6" />,
      title: 'Cinematic Videography',
      desc: 'Hollywood-style films that bring your memories to life on screen.',
    },
    {
      icon: <PartyPopper className="w-6 h-6" />,
      title: 'Birthday Shoots',
      desc: 'Fun, vibrant coverage of birthday celebrations for all ages.',
    },
    {
      icon: <Baby className="w-6 h-6" />,
      title: 'Baby Shower',
      desc: 'Tender moments of joy as you celebrate the arrival of your little one.',
    },
    {
      icon: <Calendar className="w-6 h-6" />,
      title: 'Naming Ceremony',
      desc: 'Sacred traditions and family blessings preserved forever.',
    },
    {
      icon: <Image className="w-6 h-6" />,
      title: 'Passport Photos',
      desc: 'Professional, compliant passport and ID photographs.',
    },
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: 'Studio Portraits',
      desc: 'Classic and contemporary portraits in our professional studio.',
    },
  ]

  useEffect(() => {
    if (!sectionRef.current) return
    const cards = sectionRef.current.querySelectorAll('.service-card')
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
          delay: (index % 4) * 0.1,
          ease: 'power2.out',
        })
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="py-24 md:py-32 bg-[#0f0f0f]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white mb-4">
            Our Services
          </h2>
          <div className="gold-line mb-4" />
          <p className="text-[#bfbfbf] max-w-xl mx-auto">
            From grand weddings to intimate portraits, we offer a comprehensive range of photography services.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <div
              key={i}
              className="service-card bg-[#2d2d2d] rounded-lg p-6 group hover:-translate-y-2 transition-all duration-300 border border-transparent hover:border-[#d8af72]/30"
            >
              <div className="w-12 h-12 rounded-full bg-[#d8af72]/10 flex items-center justify-center text-[#d8af72] mb-4 group-hover:bg-[#d8af72] group-hover:text-[#0f0f0f] transition-all duration-300">
                {service.icon}
              </div>
              <h3 className="font-serif text-xl text-white mb-2">{service.title}</h3>
              <p className="text-[#bfbfbf] text-sm leading-relaxed">{service.desc}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/services" className="btn-outline">
            View All Services
          </Link>
        </div>
      </div>
    </section>
  )
}

/* ─── Statistics Section ─── */
function Stats() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [counters, setCounters] = useState({ events: 0, clients: 0, rating: 0, years: 0 })
  const hasAnimated = useRef(false)

  useEffect(() => {
    if (!sectionRef.current) return

    const trigger = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top bottom-=100',
      onEnter: () => {
        if (hasAnimated.current) return
        hasAnimated.current = true

        const duration = 2000
        const startTime = Date.now()
        const targets = { events: 500, clients: 674, rating: 4.9, years: 10 }

        const animate = () => {
          const elapsed = Date.now() - startTime
          const progress = Math.min(elapsed / duration, 1)
          const eased = 1 - Math.pow(1 - progress, 3)

          setCounters({
            events: Math.round(targets.events * eased),
            clients: Math.round(targets.clients * eased),
            rating: Math.round(targets.rating * eased * 10) / 10,
            years: Math.round(targets.years * eased),
          })

          if (progress < 1) requestAnimationFrame(animate)
        }
        requestAnimationFrame(animate)
      },
    })

    return () => trigger.kill()
  }, [])

  const stats = [
    { value: `${counters.events}+`, label: 'Events Covered' },
    { value: `${counters.clients}+`, label: 'Happy Clients' },
    { value: `${counters.rating}`, label: 'Google Rating', star: true },
    { value: `${counters.years}+`, label: 'Years Experience' },
  ]

  return (
    <section ref={sectionRef} className="py-20 bg-[#0f0f0f] border-y border-[#2d2d2d]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:divide-x lg:divide-[#2d2d2d]">
          {stats.map((stat, i) => (
            <div key={i} className="text-center">
              <div className="font-serif text-4xl md:text-5xl text-[#d8af72] mb-2">
                {stat.value}
                {stat.star && (
                  <Star className="inline-block w-6 h-6 ml-1 fill-[#d8af72] text-[#d8af72]" />
                )}
              </div>
              <div className="text-[#bfbfbf] text-sm uppercase tracking-widest">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── Testimonials Section ─── */
function Testimonials() {
  const sectionRef = useRef<HTMLDivElement>(null)

  const testimonials = [
    {
      quote: "Amazing experience — the team was professional, friendly, and extremely cooperative. They captured every moment of our wedding beautifully.",
      name: 'Priya & Rahul',
      event: 'Wedding',
    },
    {
      quote: "Wonderful studio. Staff guided us through poses and delivered beautifully edited photos on time. Highly recommended!",
      name: 'Ananya Sharma',
      event: 'Family Portrait',
    },
    {
      quote: "Compatible prices, great shoot quality, and excellent customer service. Our go-to studio for all family events.",
      name: 'Vikram Reddy',
      event: 'Birthday Party',
    },
  ]

  useEffect(() => {
    if (!sectionRef.current) return
    const cards = sectionRef.current.querySelectorAll('.testimonial-card')
    const ctx = gsap.context(() => {
      cards.forEach((card, index) => {
        gsap.from(card, {
          scrollTrigger: {
            trigger: card,
            start: 'top bottom-=50',
            toggleActions: 'play none none none',
          },
          y: 40,
          opacity: 0,
          duration: 0.8,
          delay: index * 0.15,
          ease: 'power2.out',
        })
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="py-24 md:py-32 bg-[#0f0f0f]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white mb-4">
            What Our Clients Say
          </h2>
          <div className="gold-line mb-4" />
        </div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="testimonial-card bg-[#161616] border-t-2 border-[#d8af72] p-8 rounded-lg"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-[#d8af72] text-[#d8af72]" />
                ))}
              </div>
              <p className="font-serif text-lg text-white italic leading-relaxed mb-6">
                "{t.quote}"
              </p>
              <div>
                <p className="text-white font-medium">{t.name}</p>
                <p className="text-[#bfbfbf] text-sm">{t.event}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── Home Page ─── */
export default function Home() {
  return (
    <>
      <Hero />
      <MomentsMosaic />
      <Services />
      <Stats />
      <Testimonials />
    </>
  )
}
