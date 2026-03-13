'use client'

import { useState, useEffect, useRef } from 'react'

// Composant pour les compteurs animés
function AnimatedCounter({ end, duration = 2000, suffix = '' }: { end: number; duration?: number; suffix?: string }) {
  const [count, setCount] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!isVisible) return

    let startTime: number
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime
      const progress = Math.min((currentTime - startTime) / duration, 1)
      setCount(Math.floor(progress * end))
      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }
    requestAnimationFrame(animate)
  }, [isVisible, end, duration])

  return <span ref={ref}>{count}{suffix}</span>
}

// Composant pour les animations au scroll
function ScrollReveal({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'} ${className}`}
    >
      {children}
    </div>
  )
}

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [showScrollTop, setShowScrollTop] = useState(false)
  const [lightboxImage, setLightboxImage] = useState<string | null>(null)
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<{ success: boolean; message: string } | null>(null)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
      setShowScrollTop(window.scrollY > 500)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus(null)

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })
      const data = await response.json()
      setSubmitStatus(data)
      if (data.success) {
        setFormData({ name: '', email: '', phone: '', message: '' })
      }
    } catch {
      setSubmitStatus({ success: false, message: 'حدث خطأ في الاتصال. يرجى المحاولة مرة أخرى.' })
    } finally {
      setIsSubmitting(false)
    }
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const testimonials = [
    { name: 'أم أحمد', text: 'روضة رائعة! ابني يحبها كثيراً ويتعلم كل يوم أشياء جديدة. المعلمات متميزات والبيئة آمنة ومحفزة.', rating: 5 },
    { name: 'أم ياسين', text: 'تجربة ممتازة مع الروضة. الأنشطة متنوعة وممتعة، والتواصل مع الأهالي ممتاز. أنصح بها بشدة!', rating: 5 },
    { name: 'أب ليلى', text: 'ابنتي تطورت كثيراً منذ التحاقها بالروضة. الفريق التعليمي محترف والمناهج متميزة.', rating: 5 },
    { name: 'أم كريم', text: 'أفضل قرار اتخذناه هو تسجيل ابننا في هذه الروضة. نشكر جميع العاملات على جهودهن المبذولة.', rating: 5 }
  ]

  const galleryImages = [
    { url: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=800', alt: 'أطفال يلعبون' },
    { url: 'https://images.unsplash.com/photo-1543269664-7eef42226a21?w=800', alt: 'نشاط تعليمي' },
    { url: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=800', alt: 'وقت القصة' },
    { url: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800', alt: 'رسم وتلوين' },
    { url: 'https://images.unsplash.com/photo-1576495199011-eb94736d05d6?w=800', alt: 'أنشطة جماعية' },
    { url: 'https://images.unsplash.com/photo-1560421683-6856ea585c78?w=800', alt: 'ألعاب تعليمية' },
    { url: 'https://images.unsplash.com/photo-1596464716127-f2a82984de30?w=800', alt: 'فنون وإبداع' },
    { url: 'https://images.unsplash.com/photo-1560969184-10fe8719e047?w=800', alt: 'احتفالات' }
  ]

  return (
    <div className="min-h-screen">
      {/* Header/Navbar */}
      <header 
        id="navbar" 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'navbar-scrolled' : 'bg-transparent'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <a href="#hero" className="flex items-center gap-3 group">
              <div className="p-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full group-hover:scale-110 transition-transform">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 text-white">
                  <path d="M9 12h.01"></path>
                  <path d="M15 12h.01"></path>
                  <path d="M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5"></path>
                  <path d="M19 6.3a9 9 0 0 1 1.8 3.9 2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1"></path>
                </svg>
              </div>
              <span className={`text-xl font-bold transition-colors logo-text ${isScrolled ? 'text-purple-900' : 'text-white'}`}>
                روضة الأطفال السعيدة
              </span>
            </a>
            
            <nav className="hidden md:flex items-center space-x-8 space-x-reverse">
              <a href="#hero" className={`nav-link font-medium transition-colors ${isScrolled ? 'text-purple-900 hover:text-purple-600' : 'text-white hover:text-purple-200'}`}>الرئيسية</a>
              <a href="#about" className={`nav-link font-medium transition-colors ${isScrolled ? 'text-purple-900 hover:text-purple-600' : 'text-white hover:text-purple-200'}`}>من نحن</a>
              <a href="#team" className={`nav-link font-medium transition-colors ${isScrolled ? 'text-purple-900 hover:text-purple-600' : 'text-white hover:text-purple-200'}`}>فريقنا</a>
              <a href="#activities" className={`nav-link font-medium transition-colors ${isScrolled ? 'text-purple-900 hover:text-purple-600' : 'text-white hover:text-purple-200'}`}>الأنشطة</a>
              <a href="#gallery" className={`nav-link font-medium transition-colors ${isScrolled ? 'text-purple-900 hover:text-purple-600' : 'text-white hover:text-purple-200'}`}>معرض الصور</a>
              <a href="#testimonials" className={`nav-link font-medium transition-colors ${isScrolled ? 'text-purple-900 hover:text-purple-600' : 'text-white hover:text-purple-200'}`}>آراء الأهالي</a>
              <a href="#contact" className={`nav-link font-medium transition-colors ${isScrolled ? 'text-purple-900 hover:text-purple-600' : 'text-white hover:text-purple-200'}`}>اتصل بنا</a>
            </nav>
            
            <button className={`md:hidden p-2 rounded-lg transition-colors menu-toggle ${isScrolled ? 'text-purple-900 hover:bg-purple-100' : 'text-white hover:bg-white/10'}`} onClick={() => setIsMenuOpen(!isMenuOpen)}>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="4" x2="20" y1="12" y2="12"></line>
                <line x1="4" x2="20" y1="6" y2="6"></line>
                <line x1="4" x2="20" y1="18" y2="18"></line>
              </svg>
            </button>
          </div>
        </div>
        
        <div id="mobile-menu" className={`mobile-menu fixed top-16 left-0 right-0 bg-white shadow-lg z-40 ${isMenuOpen ? 'active' : ''}`}>
          <div className="container mx-auto px-4 py-4">
            <div className="flex flex-col space-y-4">
              <a href="#hero" className="nav-link font-medium text-purple-600 hover:text-purple-800" onClick={() => setIsMenuOpen(false)}>الرئيسية</a>
              <a href="#about" className="nav-link font-medium text-purple-600 hover:text-purple-800" onClick={() => setIsMenuOpen(false)}>من نحن</a>
              <a href="#team" className="nav-link font-medium text-purple-600 hover:text-purple-800" onClick={() => setIsMenuOpen(false)}>فريقنا</a>
              <a href="#activities" className="nav-link font-medium text-purple-600 hover:text-purple-800" onClick={() => setIsMenuOpen(false)}>الأنشطة</a>
              <a href="#gallery" className="nav-link font-medium text-purple-600 hover:text-purple-800" onClick={() => setIsMenuOpen(false)}>معرض الصور</a>
              <a href="#testimonials" className="nav-link font-medium text-purple-600 hover:text-purple-800" onClick={() => setIsMenuOpen(false)}>آراء الأهالي</a>
              <a href="#contact" className="nav-link font-medium text-purple-600 hover:text-purple-800" onClick={() => setIsMenuOpen(false)}>اتصل بنا</a>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="hero" className="hero-section flex items-center justify-center relative">
        <div className="absolute inset-0 overflow-hidden">
          <div className="floating-element top-20 right-20 animate-float">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-8 w-8 text-yellow-300">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
            </svg>
          </div>
          <div className="floating-element top-40 left-20 animate-bounce-gentle">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 text-pink-300">
              <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path>
            </svg>
          </div>
          <div className="floating-element bottom-40 left-40 animate-float" style={{ animationDelay: '2s' }}>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-10 w-10 text-cyan-300">
              <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"></path>
              <path d="M5 3v4"></path>
              <path d="M19 17v4"></path>
              <path d="M3 5h4"></path>
              <path d="M17 19h4"></path>
            </svg>
          </div>
          <div className="floating-element bottom-20 right-20 animate-bounce-gentle" style={{ animationDelay: '1s' }}>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-12 w-12 text-yellow-400">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
            </svg>
          </div>
        </div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="hero-content max-w-4xl mx-auto">
            <h1 className="hero-title mb-6">أهلاً بكم في روضة الأطفال السعيدة</h1>
            <p className="hero-description mb-8 max-w-2xl mx-auto">حيث نبني المستقبل يداً بيد مع أطفالكم في بيئة آمنة ومحفزة للإبداع والتعلم</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#about" className="btn-magical inline-flex items-center justify-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"></path>
                </svg>
                تعرف علينا
              </a>
              <a href="#contact" className="px-8 py-3 border-2 border-white text-white rounded-full font-semibold hover:bg-white hover:text-purple-600 transition-all duration-300">
                سجل طفلك الآن
              </a>
            </div>
          </div>
        </div>
        
        <a href="#about" className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white hover:text-purple-200 transition-colors animate-bounce">
          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m6 9 6 6 6-6"></path>
          </svg>
        </a>
      </section>

      {/* Statistics Section */}
      <section className="py-16 bg-gradient-to-r from-purple-600 to-pink-600 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <ScrollReveal>
              <div className="stat-item">
                <div className="text-4xl md:text-5xl font-bold mb-2">
                  <AnimatedCounter end={200} suffix="+" />
                </div>
                <p className="text-purple-100">طفل سعيد</p>
              </div>
            </ScrollReveal>
            <ScrollReveal>
              <div className="stat-item">
                <div className="text-4xl md:text-5xl font-bold mb-2">
                  <AnimatedCounter end={15} suffix="+" />
                </div>
                <p className="text-purple-100">سنة خبرة</p>
              </div>
            </ScrollReveal>
            <ScrollReveal>
              <div className="stat-item">
                <div className="text-4xl md:text-5xl font-bold mb-2">
                  <AnimatedCounter end={20} suffix="+" />
                </div>
                <p className="text-purple-100">معلمة متخصصة</p>
              </div>
            </ScrollReveal>
            <ScrollReveal>
              <div className="stat-item">
                <div className="text-4xl md:text-5xl font-bold mb-2">
                  <AnimatedCounter end={50} suffix="+" />
                </div>
                <p className="text-purple-100">نشاط متنوع</p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gradient-to-br from-pink-50 to-purple-50">
        <div className="container mx-auto px-4">
          <div className="section-header">
            <h2 className="section-title">من نحن</h2>
            <p className="section-description">روضة الأطفال السعيدة هي المكان الآمن والمحفز الذي ينمو فيه أطفالكم ويتعلمون ويمرحون</p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            <ScrollReveal>
              <div className="card-magical rounded-2xl p-8">
                <img src="https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="رؤيتنا" className="w-full h-64 object-cover rounded-xl mb-6" />
                <h3 className="text-2xl font-bold text-gray-800 mb-4">رؤيتنا</h3>
                <p className="text-gray-600 leading-relaxed">نسعى لأن نكون الخيار الأول للأهالي في تربية وتعليم أطفالهم في بيئة آمنة ومحفزة تنمي إبداعهم وتطور مهاراتهم الاجتماعية والتعليمية</p>
              </div>
            </ScrollReveal>
            
            <ScrollReveal>
              <div className="card-magical rounded-2xl p-8">
                <img src="https://images.unsplash.com/photo-1543269664-7eef42226a21?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="رسالتنا" className="w-full h-64 object-cover rounded-xl mb-6" />
                <h3 className="text-2xl font-bold text-gray-800 mb-4">رسالتنا</h3>
                <p className="text-gray-600 leading-relaxed">توفير تعليم متميز للأطفال في مراحلهم المبكرة من خلال بيئة تعليمية محفزة وآمنة، مع التركيز على التطوير الشامل للطفل جسدياً وعقلياً واجتماعياً وعاطفياً</p>
              </div>
            </ScrollReveal>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: 'M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z', title: 'الحب والرعاية', desc: 'نوفر بيئة مليئة بالحب والاهتمام لكل طفل، حيث يشعر بالأمان والراحة', color: 'pink' },
              { icon: 'M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z', title: 'الأمان', desc: 'سلامة أطفالكم هي أولويتنا القصوى، مع توفير بيئة آمنة ومراقبة مستمرة', color: 'green' },
              { icon: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 7a4 4 0 1 0 0 8 4 4 0 0 0 0-8z', title: 'التعلم الجماعي', desc: 'نشجع التعاون والتفاعل بين الأطفال لتطوير مهاراتهم الاجتماعية', color: 'blue' },
              { icon: 'M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5M9 18h6M10 22h4', title: 'الإبداع والابتكار', desc: 'ننمي القدرات الإبداعية لكل طفل من خلال الأنشطة المتنوعة والمحفزة', color: 'yellow' }
            ].map((value, index) => (
              <ScrollReveal key={index}>
                <div className="card-magical rounded-2xl p-6 text-center group hover:scale-105 transition-transform duration-300">
                  <div className="mb-4 flex justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`h-8 w-8 text-${value.color}-500`}>
                      <path d={value.icon}></path>
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3">{value.title}</h3>
                  <p className="text-gray-600">{value.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="py-20 bg-gradient-to-br from-blue-50 to-cyan-50">
        <div className="container mx-auto px-4">
          <div className="section-header">
            <h2 className="section-title">فريقنا المتميز</h2>
            <p className="section-description">نفتخر بفريق من المعلمات المؤهلات والمتخصصات في التربية المبكرة</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: 'أ. فاطمة أحمد', role: 'مديرة الروضة', exp: '15 سنة', spec: 'التربية المبكرة وإدارة المؤسسات التعليمية', icon: 'female-icon-1' },
              { name: 'أ. زينب محمد', role: 'معلمة أساسية', exp: '8 سنوات', spec: 'تنمية المهارات الحركية والاجتماعية', icon: 'female-icon-2' },
              { name: 'أ. سارة علي', role: 'أخصائية أنشطة', exp: '5 سنوات', spec: 'الأنشطة الفنية والإبداعية', icon: 'female-icon-3' },
              { name: 'أ. مريم حسن', role: 'معلمة مساعدة', exp: '3 سنوات', spec: 'تعليم اللغة العربية والأناشيد', icon: 'female-icon-4' }
            ].map((member, index) => (
              <ScrollReveal key={index}>
                <div className="card-magical rounded-2xl p-6 text-center group hover:scale-105 transition-all duration-300">
                  <div className="relative mb-6">
                    <div className={`female-icon ${member.icon}`}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                        <circle cx="12" cy="7" r="4"></circle>
                      </svg>
                    </div>
                    <div className="absolute -bottom-2 -right-2 bg-yellow-400 rounded-full p-2">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 text-white fill-current">
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                      </svg>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{member.name}</h3>
                  <p className="text-purple-600 font-semibold mb-4">{member.role}</p>
                  <div className="space-y-2 text-sm text-gray-600">
                    <div className="flex items-center justify-center gap-2">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 text-blue-500">
                        <circle cx="12" cy="8" r="6"></circle>
                        <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"></path>
                      </svg>
                      <span>خبرة: {member.exp}</span>
                    </div>
                    <p className="font-medium">{member.spec}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Activities Section */}
      <section id="activities" className="py-20 bg-gradient-to-br from-green-50 to-teal-50">
        <div className="container mx-auto px-4">
          <div className="section-header">
            <h2 className="section-title">أنشطتنا المتنوعة</h2>
            <p className="section-description">نقدم مجموعة واسعة من الأنشطة التعليمية والترفيهية المناسبة لكل طفل</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: 'الأنشطة الفنية', desc: 'الرسم والتلوين والأشغال اليدوية لتنمية الإبداع والخيال', color: 'pink', icon: 'M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z' },
              { title: 'الأنشطة الموسيقية', desc: 'تعلم الأناشيد والآلات الموسيقية البسيطة لتطوير الحس الموسيقي', color: 'blue', icon: 'M9 18V5l12-2v13M6 18a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM18 16a3 3 0 1 0 0 6 3 3 0 0 0 0-6z' },
              { title: 'القراءة والحكايات', desc: 'قصص تفاعلية وحكايات مشوقة لتنمية مهارات اللغة والخيال', color: 'green', icon: 'M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2zM22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z' },
              { title: 'الألعاب الجماعية', desc: 'أنشطة تعاونية وألعاب جماعية لتطوير المهارات الاجتماعية', color: 'purple', icon: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 7a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75' },
              { title: 'الألعاب التعليمية', desc: 'ألعاب تفاعلية ممتعة لتعلم الأرقام والحروف والألوان', color: 'yellow', icon: 'M6 11h4M8 9v4M15 12h.01M18 10h.01M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258A4 4 0 0 0 17.32 5z' },
              { title: 'الأنشطة الحركية', desc: 'تمارين بدنية وألعاب حركية مناسبة لتطوير المهارات الحركية', color: 'red', icon: 'M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z' }
            ].map((activity, index) => (
              <ScrollReveal key={index}>
                <div className={`card-magical rounded-2xl p-6 bg-gradient-to-br from-${activity.color}-100 to-${activity.color}-50 border-2 border-white/50 hover:scale-105 transition-all duration-300 group activity-card`}>
                  <div className="mb-4 flex justify-center">
                    <div className="p-3 bg-white rounded-full shadow-lg activity-icon">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`h-8 w-8 text-${activity.color}-500`}>
                        <path d={activity.icon}></path>
                      </svg>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3 text-center">{activity.title}</h3>
                  <p className="text-gray-600 text-center leading-relaxed">{activity.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section with Lightbox */}
      <section id="gallery" className="py-20 bg-gradient-to-br from-yellow-50 to-orange-50">
        <div className="container mx-auto px-4">
          <div className="section-header">
            <h2 className="section-title">معرض الصور</h2>
            <p className="section-description">لحظات سعيدة من يوميات أطفالنا في الروضة</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {galleryImages.map((image, index) => (
              <ScrollReveal key={index}>
                <div 
                  className="gallery-item group cursor-pointer"
                  onClick={() => setLightboxImage(image.url)}
                >
                  <img 
                    src={image.url} 
                    alt={image.alt} 
                    className="w-full h-48 object-cover rounded-xl"
                  />
                  <div className="gallery-overlay rounded-xl">
                    <div className="text-white text-center">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-8 w-8 mx-auto mb-2">
                        <circle cx="11" cy="11" r="8"></circle>
                        <path d="m21 21-4.3-4.3"></path>
                        <path d="M11 8v6"></path>
                        <path d="M8 11h6"></path>
                      </svg>
                      <p className="text-sm">اضغط للتكبير</p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxImage && (
        <div 
          className="fixed inset-0 z-[60] bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightboxImage(null)}
        >
          <button 
            className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors"
            onClick={() => setLightboxImage(null)}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 6 6 18"></path>
              <path d="m6 6 12 12"></path>
            </svg>
          </button>
          <img 
            src={lightboxImage} 
            alt="صورة مكبرة" 
            className="max-w-full max-h-[90vh] object-contain rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="container mx-auto px-4">
          <div className="section-header">
            <h2 className="section-title">آراء أولياء الأمور</h2>
            <p className="section-description">ماذا يقول أولياء الأمور عن تجربتهم معنا</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {testimonials.map((testimonial, index) => (
              <ScrollReveal key={index}>
                <div className="card-magical rounded-2xl p-6 h-full">
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <svg key={i} xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-yellow-400">
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                      </svg>
                    ))}
                  </div>
                  <p className="text-gray-600 mb-6 leading-relaxed italic">&quot;{testimonial.text}&quot;</p>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center text-white font-bold">
                      {testimonial.name.charAt(0)}
                    </div>
                    <p className="font-semibold text-gray-800">{testimonial.name}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Events Section */}
      <section id="events" className="py-20 bg-gradient-to-br from-indigo-50 to-purple-50">
        <div className="container mx-auto px-4">
          <div className="section-header">
            <h2 className="section-title">الفعاليات والأحداث</h2>
            <p className="section-description">تابعوا أحدث الفعاليات والأنشطة المقامة في روضتنا</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: 'يوم مفتوح للأهالي', date: '١٥ أبريل ٢٠٢٤', time: '10:00 صباحاً - 12:00 ظهراً', location: 'الروضة الرئيسية', desc: 'ندعو جميع الأهالي لزيارة الروضة والتعرف على أنشطة أطفالهم' },
              { title: 'احتفال يوم الطفل العالمي', date: '٢٠ أبريل ٢٠٢٤', time: '9:00 صباحاً - 11:00 صباحاً', location: 'القاعة الكبيرة', desc: 'احتفال خاص بيوم الطفل العالمي مع الألعاب والأنشطة الترفيهية' },
              { title: 'ورشة تدريبية للأهالي', date: '٢٥ أبريل ٢٠٢٤', time: '2:00 ظهراً - 4:00 عصراً', location: 'قاعة الاجتماعات', desc: 'ورشة تدريبية مجانية للأهالي حول أساليب التعامل مع الأطفال' },
              { title: 'معرض أعمال الأطفال الفنية', date: '١ مايو ٢٠٢٤', time: '10:30 صباحاً - 12:30 ظهراً', location: 'صالة المعارض', desc: 'معرض خاص لعرض الأعمال الفنية والإبداعية التي أنجزها أطفالنا' }
            ].map((event, index) => (
              <ScrollReveal key={index}>
                <div className="card-magical rounded-2xl overflow-hidden hover:scale-105 transition-all duration-300">
                  <img 
                    src={`https://images.unsplash.com/photo-${index % 2 === 0 ? '1503454537195-1dcabb73ffb9' : '1543269664-7eef42226a21'}?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80`} 
                    alt={event.title} 
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-3">{event.title}</h3>
                    <p className="text-gray-600 mb-4 leading-relaxed">{event.desc}</p>
                    <div className="space-y-2 text-sm text-gray-500">
                      <div className="flex items-center gap-2">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 text-blue-500">
                          <path d="M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"></path>
                        </svg>
                        <span>{event.date}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 text-green-500">
                          <circle cx="12" cy="12" r="10"></circle>
                          <polyline points="12 6 12 12 16 14"></polyline>
                        </svg>
                        <span>{event.time}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 text-red-500">
                          <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path>
                          <circle cx="12" cy="10" r="3"></circle>
                        </svg>
                        <span>{event.location}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gradient-to-br from-teal-50 to-cyan-50">
        <div className="container mx-auto px-4">
          <div className="section-header">
            <h2 className="section-title">تواصل معنا</h2>
            <p className="section-description">نحن هنا للإجابة على جميع استفساراتكم ومساعدتكم في تسجيل أطفالكم</p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="space-y-8">
              <ScrollReveal>
                <div className="card-magical rounded-2xl p-8">
                  <h3 className="text-2xl font-bold text-gray-800 mb-6">معلومات الاتصال</h3>
                  <div className="space-y-6">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-blue-100 rounded-full">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 text-blue-600">
                          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                        </svg>
                      </div>
                      <div>
                        <p className="font-semibold text-gray-800">الهاتف</p>
                        <a href="tel:+212600000000" className="text-blue-600 hover:text-blue-800">+212 6 00 00 00 00</a>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-green-100 rounded-full">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 text-green-600">
                          <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                        </svg>
                      </div>
                      <div>
                        <p className="font-semibold text-gray-800">البريد الإلكتروني</p>
                        <a href="mailto:info@happy-kids.com" className="text-green-600 hover:text-green-800">info@happy-kids.com</a>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-red-100 rounded-full">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 text-red-600">
                          <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path>
                          <circle cx="12" cy="10" r="3"></circle>
                        </svg>
                      </div>
                      <div>
                        <p className="font-semibold text-gray-800">العنوان</p>
                        <p className="text-gray-600">شارع الزهور، حي الربيع، المدينة</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-purple-100 rounded-full">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 text-purple-600">
                          <circle cx="12" cy="12" r="10"></circle>
                          <polyline points="12 6 12 12 16 14"></polyline>
                        </svg>
                      </div>
                      <div>
                        <p className="font-semibold text-gray-800">ساعات العمل</p>
                        <p className="text-gray-600">الأحد - الخميس: 7:30 ص - 2:00 م</p>
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>
            
            <ScrollReveal>
              <div className="card-magical rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-gray-800 mb-6">أرسل رسالة</h3>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">الاسم الكامل *</label>
                    <input 
                      type="text" 
                      id="name" 
                      name="name" 
                      required 
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors form-input" 
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">البريد الإلكتروني *</label>
                    <input 
                      type="email" 
                      id="email" 
                      name="email" 
                      required 
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors form-input" 
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">رقم الهاتف</label>
                    <input 
                      type="tel" 
                      id="phone" 
                      name="phone" 
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors form-input" 
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">رسالتك *</label>
                    <textarea 
                      id="message" 
                      name="message" 
                      required 
                      rows={4} 
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors resize-vertical form-input"
                    ></textarea>
                  </div>
                  
                  {submitStatus && (
                    <div className={`p-4 rounded-lg ${submitStatus.success ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                      {submitStatus.message}
                    </div>
                  )}
                  
                  <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="w-full btn-magical flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        جاري الإرسال...
                      </>
                    ) : (
                      <>
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="m22 2-7 20-4-9-9-4Z"></path>
                          <path d="M22 2 11 13"></path>
                        </svg>
                        إرسال الرسالة
                      </>
                    )}
                  </button>
                </form>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-purple-900 to-indigo-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-8 w-8 text-white">
                    <path d="M9 12h.01"></path>
                    <path d="M15 12h.01"></path>
                    <path d="M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5"></path>
                    <path d="M19 6.3a9 9 0 0 1 1.8 3.9 2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1"></path>
                  </svg>
                </div>
                <h3 className="text-2xl font-bold">روضة الأطفال السعيدة</h3>
              </div>
              <p className="text-purple-200 mb-6 leading-relaxed max-w-md">نحن ملتزمون بتوفير بيئة تعليمية آمنة ومحفزة حيث يمكن لأطفالكم أن ينموا ويتعلموا ويستكشفوا إمكاناتهم الكاملة.</p>
              <div className="flex gap-4">
                <a href="#" className="p-2 bg-blue-600 rounded-full hover:bg-blue-700 transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                  </svg>
                </a>
                <a href="#" className="p-2 bg-pink-600 rounded-full hover:bg-pink-700 transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line>
                  </svg>
                </a>
                <a href="#" className="p-2 bg-blue-400 rounded-full hover:bg-blue-500 transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
                    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
                  </svg>
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">روابط سريعة</h4>
              <ul className="space-y-2">
                <li><a href="#hero" className="footer-link text-purple-200">الرئيسية</a></li>
                <li><a href="#about" className="footer-link text-purple-200">من نحن</a></li>
                <li><a href="#team" className="footer-link text-purple-200">فريقنا</a></li>
                <li><a href="#activities" className="footer-link text-purple-200">الأنشطة</a></li>
                <li><a href="#gallery" className="footer-link text-purple-200">معرض الصور</a></li>
                <li><a href="#contact" className="footer-link text-purple-200">اتصل بنا</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">معلومات الاتصال</h4>
              <div className="space-y-3 text-purple-200">
                <p>📍 شارع الزهور، حي الربيع</p>
                <p>📞 +212 6 00 00 00 00</p>
                <p>✉️ info@happy-kids.com</p>
                <p>🕐 الأحد - الخميس: 7:30 ص - 2:00 م</p>
              </div>
            </div>
          </div>
          
          <div className="border-t border-purple-700 mt-8 pt-8 text-center">
            <p className="text-purple-200">
              © 2025 روضة الأطفال السعيدة. جميع الحقوق محفوظة.
            </p>
          </div>
        </div>
      </footer>

      {/* WhatsApp Floating Button */}
      <a 
        href="https://wa.me/212600000000" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 left-6 z-50 bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition-all duration-300 hover:scale-110 group"
        aria-label="تواصل عبر واتساب"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
        <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-gray-800 text-white px-3 py-2 rounded-lg text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
          تواصل معنا عبر واتساب
        </span>
      </a>

      {/* Scroll to Top Button */}
      <button 
        onClick={scrollToTop}
        className={`fixed bottom-6 right-6 z-50 bg-purple-600 text-white p-3 rounded-full shadow-lg hover:bg-purple-700 transition-all duration-300 hover:scale-110 ${showScrollTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'}`}
        aria-label="العودة للأعلى"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m18 15-6-6-6 6"></path>
        </svg>
      </button>
    </div>
  )
}
