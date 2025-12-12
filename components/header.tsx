"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-2xl font-serif font-semibold tracking-wider">
            MAISON
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="#about" className="text-sm tracking-wide hover:text-muted-foreground transition-colors">
              브랜드 소개
            </Link>
            <Link href="#story" className="text-sm tracking-wide hover:text-muted-foreground transition-colors">
              브랜드 스토리
            </Link>
            <Link href="#team" className="text-sm tracking-wide hover:text-muted-foreground transition-colors">
              팀 소개
            </Link>
            <Link href="#contact" className="text-sm tracking-wide hover:text-muted-foreground transition-colors">
              문의하기
            </Link>
            <Link href="/careers" className="text-sm tracking-wide hover:text-muted-foreground transition-colors">
              채용정보
            </Link>
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <Button variant="outline" size="sm" className="rounded-full px-6 bg-transparent">
              쇼핑하기
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="메뉴 열기">
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden py-6 flex flex-col gap-4">
            <Link href="#about" className="text-sm tracking-wide py-2" onClick={() => setIsMenuOpen(false)}>
              브랜드 소개
            </Link>
            <Link href="#story" className="text-sm tracking-wide py-2" onClick={() => setIsMenuOpen(false)}>
              브랜드 스토리
            </Link>
            <Link href="#team" className="text-sm tracking-wide py-2" onClick={() => setIsMenuOpen(false)}>
              팀 소개
            </Link>
            <Link href="#contact" className="text-sm tracking-wide py-2" onClick={() => setIsMenuOpen(false)}>
              문의하기
            </Link>
            <Link href="/careers" className="text-sm tracking-wide py-2" onClick={() => setIsMenuOpen(false)}>
              채용정보
            </Link>
            <Button variant="outline" size="sm" className="rounded-full w-fit px-6 mt-2 bg-transparent">
              쇼핑하기
            </Button>
          </nav>
        )}
      </div>
    </header>
  )
}
