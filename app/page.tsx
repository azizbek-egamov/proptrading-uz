"use client"

import type React from "react"

import { useState, useEffect, useRef, lazy, Suspense } from "react"
import Image from "next/image"
import Link from "next/link"
import Script from "next/script"
import { Phone, Play, ChevronDown, ArrowRight, ArrowUpRight, Activity, CheckCircle, DollarSign, TrendingUp, Clock, Shield, Target, Gift, Sparkles } from "lucide-react"

const PROMO_SITE_URL = process.env.NEXT_PUBLIC_PROMO_URL || "https://aksiya.xorazmforex.uz"
const TERMINAL_SITE_URL = process.env.NEXT_PUBLIC_TERMINAL_URL || "https://terminal.xorazmforex.uz"
import { Button } from "@/components/ui/button"
import MobileMenu from "@/components/mobile-menu"
import ScrollProgress from "@/components/scroll-progress"
import { useIsMobile } from "@/hooks/use-mobile"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import FloatingAiBot from "@/components/floating-ai-bot"

// Lazy load katta komponentlar - faqat kerak bo'lganda yuklanadi
const HowItWorksSection = lazy(() => import("@/components/how-it-works-section"))
const ProcessStepsSection = lazy(() => import("@/components/process-steps-section"))
const SocialProofSection = lazy(() => import("@/components/social-proof-section"))
const ShartlarSection = lazy(() => import("@/components/shartlar-section"))
const KeyslarSection = lazy(() => import("@/components/keyslar-section"))
const AloqaSection = lazy(() => import("@/components/aloqa-section"))
const Footer = lazy(() => import("@/components/footer"))
const VideoModal = lazy(() => import("@/components/video-modal"))
const TestimonialCarousel = lazy(() => import("@/components/testimonial-carousel"))
const StatsSection = lazy(() => import("@/components/stats-section"))
const FAQSection = lazy(() => import("@/components/faq-section"))
const PricingSection = lazy(() => import("@/components/pricing-section"))

// Matnlar JSON formatda
const messages = [
  "Islom 12 500$lik hisobdan 1 125$ yechdi.",
  "Anvar 25 000$lik imtihonli hisob xarid qildi!",
  "Laylo 10 000$ real imtihonsiz hisob bilan savdoni boshladi.",
  "Jamshid 50 000$ bilan 4 500$ foyda chiqardi.",
  "Sardor 200 000$ VIP hisobga o'tib, daromad oldi.",
  "Nilufar 25 000$dan 2 250$ yechdi — chiqish muvaffaqiyatli.",
  "Bek 100 000$lik prop hisobni sotib oldi — welcome aboard!",
  "Farhod 14 kun ichida 15% daromad ko'rsatdi.",
  "Diyor 12 500$ 9% profit qilib realga o'tdi — to'lov qaytarildi!",
  "Saida 50 000$ hisobdan payout oldi.",
  "Odil real hisobdan birinchi daromadini yechdi — tabrik!",
  "Kamol 10 000$ real hisobdan 900$ yechdi — nice.",
  "Shirin 25 000$ hisobdan 1 800$ foyda oldi.",
  "Javlon 100 000$ bilan cheklanmagan payoutga chiqdi.",
  "Nodir 9% profitni bajardi — prop puli 100% qaytarildi.",
  "Shahnoza 50 000$ hisobdan 3 200$ yechdi.",
  "Orif 25 000$ real hisobni aktiv qildi.",
  "Botir 200 000$ hisobdan birinchi payoutni yechdi.",
  "Qodir 12 500$ imtihonli hisob bilan start oldi.",
  "Ikrom 50 000$ hisob bilan muvaffaqiyatli savdo qilyapti.",
  "Ravshan 100 000$ real hisobni xarid qildi.",
]

export default function PropTradingLanding() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  })
  const [videoModalOpen, setVideoModalOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [currentMessage, setCurrentMessage] = useState("")
  const [messageOpacity, setMessageOpacity] = useState(1)
  const isMobile = useIsMobile()

  // References to sections for smooth scrolling
  const shartlarRef = useRef<HTMLDivElement>(null)
  const pricingRef = useRef<HTMLDivElement>(null)
  const keyslarRef = useRef<HTMLDivElement>(null)
  const aloqaRef = useRef<HTMLDivElement>(null)
  const faqRef = useRef<HTMLElement>(null)
  const heroRef = useRef<HTMLDivElement>(null)

  // Function to handle smooth scrolling without changing URL
  const scrollToSection = (sectionRef: React.RefObject<HTMLElement | HTMLDivElement | null>) => {
    if (sectionRef.current) {
      sectionRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  }

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime()
      // 31-may 2026, 23:59:59
      const targetDate = new Date(2026, 4, 31, 23, 59, 59).getTime()
      const difference = Math.max(0, targetDate - now)

      const days = Math.max(0, Math.floor(difference / (1000 * 60 * 60 * 24)))
      const hours = Math.max(0, Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)))
      const minutes = Math.max(0, Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)))
      const seconds = Math.max(0, Math.floor((difference % (1000 * 60)) / 1000))

      setTimeLeft({ days, hours, minutes, seconds })
    }, 1000)

    // Throttle scroll handler - performance optimizatsiyasi
    let ticking = false
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollPosition = window.scrollY
          setIsScrolled(scrollPosition > 50)
          ticking = false
        })
        ticking = true
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true })

    return () => {
      clearInterval(timer)
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])

  // Random matnlarni almashib turadigan useEffect
  useEffect(() => {
    // Dastlabki matnni random tanlash
    const getRandomMessage = () => {
      const randomIndex = Math.floor(Math.random() * messages.length)
      return messages[randomIndex]
    }

    // Birinchi matnni ko'rsatish
    setCurrentMessage(getRandomMessage())

    // Har 25 soniyada yangi matn ko'rsatish
    const messageInterval = setInterval(() => {
      // Fade out animatsiya
      setMessageOpacity(0)

      setTimeout(() => {
        // Yangi random matn
        setCurrentMessage(getRandomMessage())
        // Fade in animatsiya
        setMessageOpacity(1)
      }, 300) // 300ms fade out vaqt
    }, 25000) // 25 soniya interval

    return () => {
      clearInterval(messageInterval)
    }
  }, [])

  const formatTime = (time: number) => time.toString().padStart(2, "0")

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white">
      <ScrollProgress />
      {/* <ParticlesBackground /> */}

      {/* Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "py-3 bg-black/80 backdrop-blur-md shadow-lg" : "py-5"}`}
      >
        <div className="container mx-auto px-4 md:px-8 flex items-center justify-between">
          <a
            href="/"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center space-x-2 cursor-pointer"
          >
            <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center">
              <div className="w-5 h-5 bg-white rounded-full"></div>
            </div>
            <span className="text-xl md:text-2xl font-bold text-blue-200">PROPTRADING.UZ</span>
          </a>

          <div className="hidden lg:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection(shartlarRef)}
              className="hover:text-blue-400 transition-colors relative group"
            >
              Shartlar
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-400 transition-all duration-300 group-hover:w-full"></span>
            </button>
            <button
              onClick={() => scrollToSection(pricingRef)}
              className="hover:text-blue-400 transition-colors relative group"
            >
              Narxlar
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-400 transition-all duration-300 group-hover:w-full"></span>
            </button>
            <button
              onClick={() => scrollToSection(keyslarRef)}
              className="hover:text-blue-400 transition-colors relative group"
            >
              Keyslar
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-400 transition-all duration-300 group-hover:w-full"></span>
            </button>
            <button
              onClick={() => scrollToSection(faqRef)}
              className="hover:text-blue-400 transition-colors relative group"
            >
              F.A.Q
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-400 transition-all duration-300 group-hover:w-full"></span>
            </button>
            <button
              onClick={() => scrollToSection(aloqaRef)}
              className="hover:text-blue-400 transition-colors relative group"
            >
              Aloqa
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-400 transition-all duration-300 group-hover:w-full"></span>
            </button>
            <a
              href={TERMINAL_SITE_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/35 bg-blue-500/10 px-3 py-1 text-sm font-semibold text-cyan-200 transition hover:border-cyan-400 hover:bg-blue-500/20 hover:text-white"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <span>AI Terminal</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-80" />
            </a>
          </div>

          <div className="flex items-center space-x-3">
            <div className="hidden xl:flex items-center space-x-2 text-sm">
              <Phone className="w-4 h-4 text-blue-400" />
              <span>{process.env.NEXT_PUBLIC_PHONE_NUMBER || "+998 87 460 06 00"}</span>
            </div>
            <a
              href={PROMO_SITE_URL}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-2 rounded-full border border-cyan-400/45 bg-blue-500/15 px-4 py-2 text-xs font-bold text-cyan-200 shadow-[0_0_20px_rgba(34,211,238,0.18)] backdrop-blur-md transition hover:-translate-y-0.5 hover:border-cyan-300 hover:bg-blue-500/25 hover:text-white"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-300 opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400"></span>
              </span>
              <Gift className="w-3.5 h-3.5 text-cyan-300" />
              <span>1+1 Aksiya</span>
            </a>
            {!isMobile && (
              <>
                <Button onClick={() => scrollToSection(pricingRef)} className="btn-gradient">
                  Prop hisob narxlari!
                </Button>
              </>
            )}
            <div className="lg:hidden">
              <MobileMenu
                scrollToSection={scrollToSection}
                refs={{ shartlarRef, pricingRef, keyslarRef, aloqaRef, faqRef }}
              />
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div ref={heroRef} className="pt-28 md:pt-36 pb-16 md:pb-24 relative z-10 overflow-hidden">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-6 md:space-y-8">
              <div className="space-y-4">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight animate-fade-in-left text-shadow-lg">
                  10 000$ dan 200 000$ gacha <span className="text-blue-400 font-bold">TREYDINGda SAVDO</span> uchun hisoblar!
                </h1>
              </div>

              <p className="text-lg md:text-xl text-gray-300 max-w-lg animate-fade-in-up animate-delay-300">
                <span className="font-bold text-white">Treydermisiz ? Yangimisiz ?</span> katta kapital olib hoziroq savdoni boshlang!
              </p>

              <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up animate-delay-400">
                <Button onClick={() => scrollToSection(pricingRef)} className="btn-gradient animate-pulse-glow">
                  Prop hisob olaman!
                </Button>
                <Button
                  variant="outline"
                  className="btn-outline hover-shine bg-transparent"
                  onClick={() => setVideoModalOpen(true)}
                >
                  <Play className="w-5 h-5 mr-2" /> Prop hisob nima ?
                </Button>
              </div>

              {/* Sleek Cyan-Blue Glass 1+1 Promo CTA Card */}
              <div className="animate-fade-in-up animate-delay-500">
                <a
                  href={PROMO_SITE_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="group relative flex items-center justify-between gap-4 overflow-hidden rounded-2xl border border-cyan-400/35 bg-gradient-to-r from-slate-900/90 via-blue-950/85 to-slate-900/90 p-4 shadow-[0_14px_38px_-12px_rgba(34,211,238,0.28)] backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-cyan-300/70 hover:shadow-[0_18px_44px_-10px_rgba(34,211,238,0.42)] sm:max-w-lg"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 text-white shadow-lg shadow-cyan-500/30 transition group-hover:scale-105">
                      <Gift className="h-6 w-6" />
                    </span>
                    <div className="text-left">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-cyan-300">
                        <Sparkles className="h-3.5 w-3.5" />
                        Yangi yil aksiyasi • 1+1 Prop
                      </span>
                      <strong className="block text-sm font-bold text-white sm:text-base">
                        1 ta Prop oling — Real Lite SOVG‘A!
                      </strong>
                    </div>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white px-4 py-2 text-xs font-extrabold text-slate-950 shadow transition group-hover:bg-cyan-300">
                    <span>O‘tish</span>
                    <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                  </span>
                </a>
              </div>

              {/* Countdown Timer (Vaqtincha izohga olindi)
              <div className="space-y-4 animate-fade-in-up animate-delay-500">
                <div className="flex items-center justify-center lg:justify-start space-x-2 md:space-x-4 text-center">
                  <div className="card-gradient p-2 md:p-4 min-w-[60px] md:min-w-[80px] hover-lift">
                    <div className="text-2xl md:text-3xl lg:text-4xl font-bold text-blue-300">
                      {formatTime(timeLeft.days)}
                    </div>
                    <div className="text-xs md:text-sm text-gray-400 uppercase tracking-wider">KUN</div>
                  </div>
                  <div className="text-xl md:text-2xl lg:text-3xl font-bold text-blue-400">:</div>
                  <div className="card-gradient p-2 md:p-4 min-w-[60px] md:min-w-[80px] hover-lift">
                    <div className="text-2xl md:text-3xl lg:text-4xl font-bold text-blue-300">
                      {formatTime(timeLeft.hours)}
                    </div>
                    <div className="text-xs md:text-sm text-gray-400 uppercase tracking-wider">SOAT</div>
                  </div>
                  <div className="text-xl md:text-2xl lg:text-3xl font-bold text-blue-400">:</div>
                  <div className="card-gradient p-2 md:p-4 min-w-[60px] md:min-w-[80px] hover-lift">
                    <div className="text-2xl md:text-3xl lg:text-4xl font-bold animate-pulse text-blue-300">
                      {formatTime(timeLeft.minutes)}
                    </div>
                    <div className="text-xs md:text-sm text-gray-400 uppercase tracking-wider">DAQIQA</div>
                  </div>
                  <div className="text-xl md:text-2xl lg:text-3xl font-bold text-blue-400">:</div>
                  <div className="card-gradient p-2 md:p-4 min-w-[60px] md:min-w-[80px] hover-lift">
                    <div className="text-2xl md:text-3xl lg:text-4xl font-bold animate-pulse text-blue-300">
                      {formatTime(timeLeft.seconds)}
                    </div>
                    <div className="text-xs md:text-sm text-gray-400 uppercase tracking-wider">SONIYA</div>
                  </div>
                </div>
                <p className="text-center lg:text-left text-xs md:text-sm text-blue-300 uppercase tracking-wider animate-fade-in-up animate-delay-600 font-medium">
                  CHEGIRMALAR TUGASHIGACHA QOLGAN VAQT
                </p>
              </div>
              */}
            </div>

            {/* Right Content - Mobile Mockups */}
            <div className="relative flex justify-center lg:justify-end animate-fade-in-right animate-delay-300">
              <div className="relative w-full max-w-md lg:max-w-lg animate-float">
                <Image
                  src="/images/hero-phones.png"
                  alt="Trading Mobile Apps"
                  width={600}
                  height={400}
                  className="w-full h-auto object-contain img-hero hover-scale"
                  priority
                  loading="eager"
                  quality={85}
                />
                {/* Enhanced Glow effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-2xl blur-3xl -z-10 scale-110"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-2xl blur-2xl -z-10 scale-125 animate-gradient"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Down Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center animate-bounce">
          <span className="text-sm text-blue-400 mb-2">Pastga</span>
          <ChevronDown className="w-6 h-6 text-blue-400" />
        </div>

        {/* Background Elements */}
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl -z-10 animate-float"></div>
        <div
          className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl -z-10 animate-float"
          style={{ animationDelay: "3s" }}
        ></div>
      </div>

      {/* Features Section */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-gray-900/80 to-black/80 relative">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white animate-fade-in-up">
              Nima uchun <span className="text-blue-400">PROPTRADING.UZ</span> bilan ishlash kerak?
            </h2>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto animate-fade-in-up animate-delay-200">
              Biz sizga eng yaxshi prop trading xizmatlarini taqdim etamiz va muvaffaqiyatga erishishingizga yordam
              beramiz
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: (
                  <svg
                    className="w-10 h-10 text-blue-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                ),
                title: "Katta kapital",
                description:
                  "Bizning prop hisoblarimiz orqali siz katta kapital bilan savdo qilish imkoniyatiga ega bo'lasiz",
              },
              {
                icon: (
                  <svg
                    className="w-10 h-10 text-blue-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                ),
                title: "Xavfsiz va ishonchli",
                description: "Barcha hisoblar xavfsiz muhitda saqlanadi va faqat siz kirish huquqiga egasiz",
              },
              {
                icon: (
                  <svg
                    className="w-10 h-10 text-blue-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                    />
                  </svg>
                ),
                title: "Yuqori daromad",
                description: "Siz qilgan foydaning 70-90% sizga tegishli, qolgan qism kompaniya ulushi",
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="card-gradient p-8 hover-lift animate-fade-in-up"
                style={{ animationDelay: `${0.2 * (index + 1)}s` }}
              >
                <div className="w-16 h-16 rounded-full bg-blue-500/10 flex items-center justify-center mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-4">{feature.title}</h3>
                <p className="text-gray-300">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Background Pattern */}
        <div className="absolute inset-0 bg-dots opacity-20 -z-10"></div>
      </section>


      {/* Pricing Overview Section (Vkladkali) */}
      <div ref={pricingRef}>
        <Suspense fallback={<div className="min-h-[600px] bg-black" />}>
          <PricingSection />
        </Suspense>
      </div>

      {/* Secondary Ecosystem Tool: XORAZMFOREX 3.0 AI Terminal */}
      <section id="terminal" className="relative py-14 md:py-20">
        <div className="container mx-auto px-4 md:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-cyan-400/35 bg-gradient-to-br from-slate-900/95 via-blue-950/70 to-slate-900/95 p-6 shadow-[0_24px_64px_-24px_rgba(34,211,238,0.28)] backdrop-blur-xl md:p-10">
            <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />
            <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-cyan-500/10 blur-3xl" />

            <div className="grid gap-8 lg:grid-cols-[1.05fr_1fr] lg:items-center">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-cyan-300">
                    <Activity className="h-3.5 w-3.5" />
                    Xorazm Forex Ekotizimi
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-[11px] font-bold text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    WEB TERMINAL
                  </span>
                </div>

                <h2 className="mt-4 text-2xl font-bold tracking-tight text-white sm:text-3xl md:text-4xl">
                  XORAZMFOREX 3.0 — <span className="text-cyan-300">AI Treyder Terminali</span>
                </h2>

                <p className="mt-3 max-w-xl text-sm leading-7 text-gray-300 sm:text-base">
                  Prop hisobda intizomli savdo qilishda yordam beruvchi jonli grafiklar, AI bozor xulosasi, News Hub,
                  savdo signallari va treyder jurnali — hammasi bitta platformada.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={TERMINAL_SITE_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-400 px-6 py-3.5 text-sm font-extrabold text-slate-950 shadow-lg shadow-cyan-500/25 transition hover:-translate-y-0.5 hover:from-blue-400 hover:to-cyan-300"
                  >
                    <span>Terminalni ochish</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <span className="text-xs font-medium text-slate-400">
                    terminal.xorazmforex.uz
                  </span>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  {
                    title: "Jonli Kotirovkalar & Grafik",
                    desc: "Real vaqt bozor narxlari, texnik grafiklar va sessiyalar jadvali.",
                  },
                  {
                    title: "AI Bozor Xulosasi",
                    desc: "Kunlik AI tahlil va treyder uchun tezkor AI yordamchi.",
                  },
                  {
                    title: "News Hub & Makro",
                    desc: "Muhim yangiliklar, FRED, Binance va makroiqtisodiy taqvim.",
                  },
                  {
                    title: "Signallar, EA & Jurnal",
                    desc: "Savdo signallari, EA robotlar va shaxsiy treyder jurnali.",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-blue-500/20 bg-slate-950/60 p-4 transition hover:border-cyan-400/40 hover:bg-slate-900/80"
                  >
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-cyan-400" />
                      <h3 className="text-sm font-bold text-white">{item.title}</h3>
                    </div>
                    <p className="mt-1.5 text-xs leading-5 text-gray-400">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Consistency Guide Section removed */}

      {/* How It Works Section */}
      <Suspense fallback={<div className="min-h-[400px]" />}>
        <HowItWorksSection />
      </Suspense>

      {/* Process Steps Section */}
      <Suspense fallback={<div className="min-h-[400px]" />}>
        <ProcessStepsSection />
      </Suspense>

      {/* Social Proof Section */}
      <Suspense fallback={<div className="min-h-[400px]" />}>
        <SocialProofSection />
      </Suspense>

      {/* Partners Section removed */}

      {/* Stats Section */}
      <Suspense fallback={<div className="min-h-[300px]" />}>
        <StatsSection />
      </Suspense>

      {/* Testimonial Carousel */}
      <Suspense fallback={<div className="min-h-[400px]" />}>
        <TestimonialCarousel />
      </Suspense>

      {/* Shartlar Section */}
      <div ref={shartlarRef}>
        <Suspense fallback={<div className="min-h-[400px]" />}>
          <ShartlarSection />
        </Suspense>
      </div>

      {/* Keyslar Section */}
      <div ref={keyslarRef}>
        <Suspense fallback={<div className="min-h-[400px]" />}>
          <KeyslarSection />
        </Suspense>
      </div>

      <section ref={faqRef} id="faq">
        <Suspense fallback={<div className="h-screen bg-black"></div>}>
          <FAQSection />
        </Suspense>
      </section>

      {/* Aloqa Section */}
      <section ref={aloqaRef} id="aloqa">
        <Suspense fallback={<div className="h-screen bg-black"></div>}>
          <AloqaSection />
        </Suspense>
      </section>

      {/* Footer */}
      <Suspense fallback={<div className="min-h-[200px]" />}>
        <Footer />
      </Suspense>

      {/* Video Modal */}
      <Suspense fallback={null}>
        <VideoModal isOpen={videoModalOpen} onClose={() => setVideoModalOpen(false)} />
      </Suspense>

      {/* Random Messages - Chap pastki burchak */}
      {currentMessage && (
        <div className="fixed bottom-6 left-4 md:left-6 z-40 max-w-[calc(100vw-8rem)] md:max-w-sm lg:max-w-md">
          <div
            className="bg-gradient-to-r from-blue-600/90 to-purple-600/90 backdrop-blur-md rounded-lg px-3 py-2 md:px-4 md:py-3 shadow-2xl border border-blue-400/30"
            style={{
              opacity: messageOpacity,
              transition: "opacity 0.3s ease-in-out",
            }}
          >
            <div className="flex items-start space-x-2 md:space-x-3">
              <div className="flex-shrink-0 mt-1">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              </div>
              <p className="text-white text-xs md:text-sm lg:text-base font-medium leading-relaxed">
                {currentMessage}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Floating Telegram AI Bot Widget */}
      <FloatingAiBot />

      {/* Jivo Chat Widget */}
      <Script
        src="//code.jivo.ru/widget/uwsXyzIDTA"
        strategy="lazyOnload"
      />

      {/* Background Pattern - Enhanced */}
      <div className="fixed inset-0 -z-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_49%,rgba(59,130,246,0.03)_50%,transparent_51%)] bg-[length:20px_20px]"></div>
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-float"></div>
        <div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "4s" }}
        ></div>
      </div>
    </div>
  )
}
