import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Star, Target, Heart, Lightbulb, Award, Users, TrendingUp } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const imageSrc = (fileName: string) => `/images/${encodeURIComponent(fileName)}`

const values = [
  {
    icon: <Target className="w-8 h-8" />,
    title: 'Attention to Detail',
    desc: 'Every shot is carefully composed, every edit meticulously crafted. We believe perfection lies in the details.',
  },
  {
    icon: <Heart className="w-8 h-8" />,
    title: 'Client-First Approach',
    desc: 'Your vision drives our creativity. We listen, understand, and deliver beyond your expectations.',
  },
  {
    icon: <Lightbulb className="w-8 h-8" />,
    title: 'Creative Vision',
    desc: 'We bring fresh perspectives and innovative techniques to every project we undertake.',
  },
]

const awards = [
  { text: '4.9 Google Rating', icon: <Star className="w-5 h-5" /> },
  { text: '674+ Reviews', icon: <Users className="w-5 h-5" /> },
  { text: 'Top Studio in RT Nagar', icon: <Award className="w-5 h-5" /> },
  { text: '500+ Events Covered', icon: <TrendingUp className="w-5 h-5" /> },
]

export default function About() {
  const heroRef = useRef<HTMLDivElement>(null)
  const storyRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!heroRef.current) return
    const ctx = gsap.context(() => {
      gsap.from('.about-hero-text', {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
      })
    }, heroRef)
    return () => ctx.revert()
  }, [])

  useEffect(() => {
    if (!storyRef.current) return
    const ctx = gsap.context(() => {
      gsap.from('.story-image', {
        scrollTrigger: {
          trigger: '.story-image',
          start: 'top bottom-=100',
          toggleActions: 'play none none none',
        },
        x: -50,
        opacity: 0,
        duration: 1,
        ease: 'power2.out',
      })
      gsap.from('.story-text', {
        scrollTrigger: {
          trigger: '.story-text',
          start: 'top bottom-=100',
          toggleActions: 'play none none none',
        },
        x: 50,
        opacity: 0,
        duration: 1,
        ease: 'power2.out',
      })
      gsap.from('.value-card', {
        scrollTrigger: {
          trigger: '.value-card',
          start: 'top bottom-=50',
          toggleActions: 'play none none none',
        },
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power2.out',
      })
    }, storyRef)
    return () => ctx.revert()
  }, [])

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
        <div className="about-hero-text relative z-10 text-center px-4">
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl text-white mb-4">
            About Royal Studio
          </h1>
          <p className="text-[#bfbfbf] text-lg max-w-xl mx-auto">
            Based in RT Nagar, Bengaluru — capturing stories since 2015
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section ref={storyRef} className="py-24 md:py-32 bg-[#0f0f0f]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
            {/* Image */}
            <div className="story-image lg:col-span-3">
              <div className="relative">
                {/* 📸 REPLACE IMAGE: About team photo — studio team or behind-the-scenes group shot, suggested ratio 4:3 landscape */}
                <img
                  src={imageSrc('2026-02-06 (1).jpg')}
                  data-replace="about-team-photo"
                  alt="Royal Studio Team"
                  className="w-full h-auto rounded-lg"
                />
                <div className="absolute -bottom-6 -right-6 bg-[#d8af72] text-[#0f0f0f] p-6 rounded-lg hidden lg:block">
                  <div className="font-serif text-3xl font-medium">10+</div>
                  <div className="text-sm">Years of Excellence</div>
                </div>
              </div>
            </div>

            {/* Text */}
            <div className="story-text lg:col-span-2">
              <h2 className="font-serif text-3xl md:text-4xl text-white mb-2">
                Welcome to
              </h2>
              <h2 className="font-serif text-3xl md:text-4xl text-[#d8af72] mb-6">
                Royal Studio
              </h2>
              <div className="gold-line mb-0 ml-0" />
              <p className="text-[#bfbfbf] leading-relaxed mb-6">
                We are a passionate photography and videography studio based in the heart of RT Nagar, Bengaluru. With over a decade of experience capturing weddings, ceremonies, corporate events, and personal milestones, we bring your memories to life with artistry and care.
              </p>
              <p className="text-[#bfbfbf] leading-relaxed mb-6">
                Our team of professional photographers and videographers uses state-of-the-art equipment to deliver stunning visuals. Whether it's the joy of a wedding, the innocence of a newborn, or the professionalism of a corporate event, we approach every project with the same dedication and creativity.
              </p>
              <p className="text-[#bfbfbf] leading-relaxed mb-8">
                We blend candid moments with traditional poses, ensuring that every important moment is preserved. Our studio is equipped with the latest technology, and our team stays updated with global trends to give you the best results.
              </p>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 fill-[#d8af72] text-[#d8af72]" />
                  <span className="text-white font-medium">4.9 Rating</span>
                </div>
                <div className="w-1 h-1 rounded-full bg-[#bfbfbf]" />
                <span className="text-[#bfbfbf]">674+ Reviews</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Awards Marquee */}
      <section className="py-12 bg-[#2d2d2d] overflow-hidden">
        <div className="flex animate-marquee whitespace-nowrap">
          {[...awards, ...awards, ...awards].map((award, i) => (
            <div
              key={i}
              className="flex items-center gap-3 mx-8 text-[#d8af72]"
            >
              {award.icon}
              <span className="font-serif text-xl">{award.text}</span>
              <span className="text-[#bfbfbf]/30 mx-4">|</span>
            </div>
          ))}
        </div>
      </section>

      {/* Studio Values */}
      <section className="py-24 md:py-32 bg-[#0f0f0f]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl text-white mb-4">
              Our Approach
            </h2>
            <div className="gold-line mb-4" />
            <p className="text-[#bfbfbf] max-w-xl mx-auto">
              The principles that guide every shot we take
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, i) => (
              <div
                key={i}
                className="value-card text-center p-8 bg-[#161616] rounded-lg border border-[#2d2d2d] hover:border-[#d8af72]/30 transition-all duration-300"
              >
                <div className="w-16 h-16 rounded-full bg-[#d8af72]/10 flex items-center justify-center text-[#d8af72] mx-auto mb-6">
                  {value.icon}
                </div>
                <h3 className="font-serif text-2xl text-white mb-4">{value.title}</h3>
                <p className="text-[#bfbfbf] leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Rating Highlight */}
      <section className="py-20 bg-[#0a0a0a] border-t border-[#2d2d2d]">
        <div className="max-w-[800px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-[#161616] rounded-2xl p-8 md:p-12 border border-[#2d2d2d]">
            <div className="flex items-center justify-center gap-2 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-8 h-8 fill-[#d8af72] text-[#d8af72]" />
              ))}
            </div>
            <div className="font-serif text-5xl md:text-6xl text-[#d8af72] mb-2">
              4.9
            </div>
            <p className="text-[#bfbfbf] mb-6">Rating on Google | 674+ Reviews</p>
            <blockquote className="font-serif text-xl md:text-2xl text-white italic leading-relaxed">
              "The best photography studio in RT Nagar. Their attention to detail and creative approach made our wedding photos truly magical."
            </blockquote>
            <p className="text-[#bfbfbf] mt-4">— A Happy Client</p>
          </div>
        </div>
      </section>

      {/* Add marquee animation styles */}
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.33%); }
        }
        .animate-marquee {
          animation: marquee 20s linear infinite;
        }
      `}</style>
    </>
  )
}
