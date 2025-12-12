import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function StorySection() {
  return (
    <section id="story" className="py-24 md:py-32 bg-secondary">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <img
                src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80"
                alt="MAISON 아뜰리에"
                className="w-full h-64 object-cover rounded-lg"
              />
              <img
                src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80"
                alt="프리미엄 원단"
                className="w-full h-48 object-cover rounded-lg"
              />
            </div>
            <div className="pt-8 space-y-4">
              <img
                src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=80"
                alt="MAISON 스타일"
                className="w-full h-48 object-cover rounded-lg"
              />
              <img
                src="https://images.unsplash.com/photo-1445205170230-053b83016050?w=800&q=80"
                alt="MAISON 부티크"
                className="w-full h-64 object-cover rounded-lg"
              />
            </div>
          </div>

          {/* Content */}
          <div className="lg:pl-8">
            <p className="text-muted-foreground text-sm tracking-[0.2em] uppercase mb-4">Brand Story</p>
            <h2 className="font-serif text-4xl md:text-5xl font-medium mb-8 text-balance">
              시간을 초월하는
              <br />
              아름다움을 담다
            </h2>
            <div className="space-y-6 text-muted-foreground leading-relaxed">
              <p>
                2015년 서울에서 시작된 MAISON은 &apos;진정한 아름다움은 시간이 지나도 변하지 않는다&apos;는 철학을
                바탕으로 설립되었습니다.
              </p>
              <p>
                우리는 트렌드를 좇기보다 클래식한 디자인에 현대적인 감각을 더해, 어떤 시대에도 사랑받을 수 있는 옷을
                만들고자 합니다.
              </p>
              <p>
                이탈리아와 프랑스의 최고급 원단을 직접 선별하고, 국내 최고의 장인들과 함께 한 땀 한 땀 정성을 담아
                제작합니다.
              </p>
            </div>
            <div className="mt-10 flex flex-wrap gap-8">
              <div>
                <p className="font-serif text-4xl font-medium">10+</p>
                <p className="text-muted-foreground text-sm mt-1">Years of Excellence</p>
              </div>
              <div>
                <p className="font-serif text-4xl font-medium">50K+</p>
                <p className="text-muted-foreground text-sm mt-1">Happy Customers</p>
              </div>
              <div>
                <p className="font-serif text-4xl font-medium">15+</p>
                <p className="text-muted-foreground text-sm mt-1">Global Partners</p>
              </div>
            </div>
            <Button className="mt-10 rounded-full px-8" size="lg">
              더 알아보기
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
