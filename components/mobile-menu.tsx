"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Menu, X, Phone, Gift, ArrowRight, Activity, ArrowUpRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const PROMO_SITE_URL = process.env.NEXT_PUBLIC_PROMO_URL || "https://aksiya.xorazmforex.uz"
const TERMINAL_SITE_URL = process.env.NEXT_PUBLIC_TERMINAL_URL || "https://terminal.xorazmforex.uz"

interface MobileMenuProps {
  scrollToSection: (ref: React.RefObject<HTMLElement | null>) => void
  refs: {
    shartlarRef: React.RefObject<HTMLElement | null>
    pricingRef: React.RefObject<HTMLElement | null>
    keyslarRef: React.RefObject<HTMLElement | null>
    aloqaRef: React.RefObject<HTMLElement | null>
    faqRef: React.RefObject<HTMLElement | null>
  }
}

export default function MobileMenu({ scrollToSection, refs }: MobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [isAnimating, setIsAnimating] = useState(false)

  const handleClick = (ref: React.RefObject<HTMLElement | null>) => {
    if (ref.current) {
      scrollToSection(ref)
      closeMenu()
    }
  }

  const toggleMenu = () => {
    if (isOpen) {
      closeMenu()
    } else {
      openMenu()
    }
  }

  const openMenu = () => {
    setIsAnimating(true)
    setIsOpen(true)
    document.body.style.overflow = "hidden"
  }

  const closeMenu = () => {
    setIsAnimating(true)
    setIsOpen(false)
    document.body.style.overflow = ""
  }

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1070 && isOpen) {
        closeMenu()
      }
    }

    window.addEventListener("resize", handleResize)
    return () => {
      window.removeEventListener("resize", handleResize)
      document.body.style.overflow = ""
    }
  }, [isOpen])

  useEffect(() => {
    if (isAnimating) {
      const timer = setTimeout(() => {
        setIsAnimating(false)
      }, 300)
      return () => clearTimeout(timer)
    }
  }, [isAnimating])

  return (
    <div className="lg:hidden">
      <Button variant="ghost" size="sm" onClick={toggleMenu} className="text-white p-2">
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </Button>

      {/* Fixed overlay that appears immediately when menu is opened */}
      {isOpen && (
        <div className="fixed top-0 left-0 w-screen h-screen bg-black/95 backdrop-blur-lg z-50" onClick={closeMenu}>
          <div
            className={`absolute top-0 right-0 w-full h-full bg-gradient-to-b from-gray-900 to-black p-6 transition-transform duration-300 ${isOpen ? "translate-x-0" : "translate-x-full"
              }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-end mb-8">
              <Button variant="ghost" size="sm" onClick={closeMenu} className="text-white p-2">
                <X className="w-6 h-6" />
              </Button>
            </div>

            <div className="flex flex-col space-y-6">
              <a
                href={PROMO_SITE_URL}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-2xl border border-cyan-400/40 bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 p-4 text-white shadow-lg shadow-cyan-500/15"
              >
                <span className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 text-white">
                    <Gift className="h-5 w-5" />
                  </span>
                  <span>
                    <strong className="block text-sm font-bold text-white">YANGI YIL 1+1 AKSIYA</strong>
                    <span className="block text-xs text-cyan-300">Imtihonli + Real Lite sovg‘a</span>
                  </span>
                </span>
                <ArrowRight className="h-5 w-5 text-cyan-300" />
              </a>

              <button
                className="block w-full text-left py-3 text-xl font-medium border-b border-gray-800 hover:text-blue-400 transition-colors"
                onClick={() => handleClick(refs.shartlarRef)}
              >
                Shartlar
              </button>
              <button
                className="block w-full text-left py-3 text-xl font-medium border-b border-gray-800 hover:text-blue-400 transition-colors"
                onClick={() => handleClick(refs.pricingRef)}
              >
                Narxlar
              </button>
              <button
                className="block w-full text-left py-3 text-xl font-medium border-b border-gray-800 hover:text-blue-400 transition-colors"
                onClick={() => handleClick(refs.keyslarRef)}
              >
                Keyslar
              </button>
              <button
                className="block w-full text-left py-3 text-xl font-medium border-b border-gray-800 hover:text-blue-400 transition-colors"
                onClick={() => handleClick(refs.faqRef)}
              >
                F.A.Q
              </button>
              <button
                className="block w-full text-left py-3 text-xl font-medium border-b border-gray-800 hover:text-blue-400 transition-colors"
                onClick={() => handleClick(refs.aloqaRef)}
              >
                Aloqa
              </button>
              <a
                href={TERMINAL_SITE_URL}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-xl border border-cyan-500/30 bg-blue-500/10 px-4 py-3 text-base font-semibold text-cyan-200 transition hover:border-cyan-400 hover:bg-blue-500/20 hover:text-white"
              >
                <span className="flex items-center gap-2.5">
                  <Activity className="h-5 w-5 text-cyan-400" />
                  <span>AI Treyder Terminali</span>
                  <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold text-emerald-300">
                    WEB
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-cyan-300" />
              </a>

              <div className="pt-6 flex items-center space-x-3">
                <Phone className="w-5 h-5 text-blue-400" />
                <span className="text-lg font-medium">{process.env.NEXT_PUBLIC_PHONE_NUMBER || "+998 87 460 06 00"}</span>
              </div>

              <Button
                onClick={() => {
                  handleClick(refs.pricingRef)
                }}
                className="btn-gradient mt-4"
              >
                Prop hisob olish
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
