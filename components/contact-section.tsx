"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { MapPin, Phone, Mail, Clock } from "lucide-react"

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
  }

  return (
    <section id="contact" className="py-24 md:py-32 bg-secondary px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <p className="text-muted-foreground text-sm tracking-[0.2em] uppercase mb-4">Get in Touch</p>
          <h2 className="font-serif text-4xl md:text-5xl font-medium mb-6">문의하기</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            협업, 제휴, 또는 기타 문의사항이 있으시면 언제든지 연락 주세요.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-background rounded-full flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-medium mb-1">오시는 길</h3>
                <p className="text-muted-foreground">서울특별시 강남구 압구정로 123</p>
                <p className="text-muted-foreground">MAISON 플래그십 스토어</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-background rounded-full flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-medium mb-1">전화 문의</h3>
                <p className="text-muted-foreground">02-1234-5678</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-background rounded-full flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-medium mb-1">이메일</h3>
                <p className="text-muted-foreground">contact@maison.co.kr</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-background rounded-full flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-medium mb-1">영업 시간</h3>
                <p className="text-muted-foreground">월-금: 10:00 - 20:00</p>
                <p className="text-muted-foreground">토-일: 11:00 - 19:00</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="name" className="text-sm font-medium mb-2 block">
                  이름
                </label>
                <Input
                  id="name"
                  placeholder="홍길동"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="rounded-lg bg-background"
                />
              </div>
              <div>
                <label htmlFor="email" className="text-sm font-medium mb-2 block">
                  이메일
                </label>
                <Input
                  id="email"
                  type="email"
                  placeholder="example@email.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="rounded-lg bg-background"
                />
              </div>
            </div>
            <div>
              <label htmlFor="message" className="text-sm font-medium mb-2 block">
                문의 내용
              </label>
              <Textarea
                id="message"
                placeholder="문의하실 내용을 입력해 주세요."
                rows={6}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="rounded-lg bg-background resize-none"
              />
            </div>
            <Button type="submit" size="lg" className="rounded-full px-10 w-full sm:w-auto">
              문의하기
            </Button>
          </form>
        </div>
      </div>
    </section>
  )
}
