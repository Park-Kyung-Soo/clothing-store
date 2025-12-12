import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1920&q=80" 
          alt="MAISON 매장 인테리어" 
          className="w-full h-full object-cover" 
        />
        <div className="absolute inset-0 bg-foreground/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <p className="text-primary-foreground/80 text-sm tracking-[0.3em] uppercase mb-6">Premium Fashion Brand</p>
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-primary-foreground font-medium leading-tight mb-8 text-balance">
          당신만의 스타일을
          <br />
          완성하다
        </h1>
        <p className="text-primary-foreground/80 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          MAISON은 시간이 지나도 변하지 않는 가치를 추구합니다.
          <br />
          품격 있는 디자인과 최상의 품질로 당신의 일상을 특별하게 만들어 드립니다.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            size="lg"
            className="rounded-full px-8 bg-primary-foreground text-primary hover:bg-primary-foreground/90"
          >
            브랜드 스토리 보기
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="rounded-full px-8 border-primary-foreground text-primary-foreground bg-transparent hover:bg-primary-foreground hover:text-primary"
          >
            쇼핑하기
          </Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-primary-foreground/60">
        <span className="text-xs tracking-widest">SCROLL</span>
        <div className="w-px h-12 bg-primary-foreground/40 animate-pulse" />
      </div>
    </section>
  )
}
