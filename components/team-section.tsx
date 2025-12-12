import { Linkedin, Instagram } from "lucide-react"

const team = [
  {
    name: "김서연",
    role: "CEO & Founder",
    image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=600&q=80",
  },
  {
    name: "이준혁",
    role: "Creative Director",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80",
  },
  {
    name: "박민지",
    role: "Head of Design",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&q=80",
  },
  {
    name: "최현우",
    role: "Marketing Director",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&q=80",
  },
]

export default function TeamSection() {
  return (
    <section id="team" className="py-24 md:py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <p className="text-muted-foreground text-sm tracking-[0.2em] uppercase mb-4">Meet the Team</p>
          <h2 className="font-serif text-4xl md:text-5xl font-medium mb-6">우리 팀을 소개합니다</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            패션에 대한 열정과 전문성을 갖춘 팀원들이 MAISON의 비전을 현실로 만들어 갑니다.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member) => (
            <div key={member.name} className="group">
              <div className="relative overflow-hidden rounded-lg mb-6">
                <img
                  src={member.image || "/placeholder.svg"}
                  alt={member.name}
                  className="w-full aspect-[4/5] object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/20 transition-colors duration-300 flex items-end justify-center pb-6 opacity-0 group-hover:opacity-100">
                  <div className="flex gap-4">
                    <a
                      href="#"
                      className="w-10 h-10 bg-background rounded-full flex items-center justify-center hover:bg-secondary transition-colors"
                      aria-label={`${member.name} LinkedIn`}
                    >
                      <Linkedin className="w-4 h-4" />
                    </a>
                    <a
                      href="#"
                      className="w-10 h-10 bg-background rounded-full flex items-center justify-center hover:bg-secondary transition-colors"
                      aria-label={`${member.name} Instagram`}
                    >
                      <Instagram className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
              <h3 className="text-lg font-medium">{member.name}</h3>
              <p className="text-muted-foreground text-sm">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
