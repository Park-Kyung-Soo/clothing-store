import { Sparkles, Leaf, Heart, Award } from "lucide-react"

const values = [
  {
    icon: Sparkles,
    number: "01",
    title: "프리미엄 품질",
    description: "최상의 원단과 정교한 마감으로 오래도록 사랑받는 제품을 만듭니다.",
  },
  {
    icon: Leaf,
    number: "02",
    title: "지속 가능성",
    description: "환경을 생각하는 지속 가능한 패션을 위해 친환경 소재와 공정을 사용합니다.",
  },
  {
    icon: Heart,
    number: "03",
    title: "고객 중심",
    description: "고객의 목소리에 귀 기울이며, 최고의 경험을 제공하기 위해 노력합니다.",
  },
  {
    icon: Award,
    number: "04",
    title: "장인 정신",
    description: "숙련된 장인들의 손끝에서 탄생하는 정교하고 완벽한 디테일을 추구합니다.",
  },
]

export default function ValuesSection() {
  return (
    <section id="about" className="py-24 md:py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <p className="text-muted-foreground text-sm tracking-[0.2em] uppercase mb-4">Our Core Values</p>
          <h2 className="font-serif text-4xl md:text-5xl font-medium text-balance">우리가 추구하는 가치</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value) => (
            <div
              key={value.number}
              className="group p-8 border border-border rounded-lg hover:border-foreground/20 transition-all duration-300 hover:shadow-lg"
            >
              <span className="font-serif text-4xl text-muted-foreground/30 group-hover:text-accent transition-colors">
                {value.number}
              </span>
              <div className="mt-6 mb-4">
                <value.icon className="w-8 h-8 text-foreground" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-medium mb-3">{value.title}</h3>
              <p className="text-muted-foreground leading-relaxed text-sm">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
