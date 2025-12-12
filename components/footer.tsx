import Link from "next/link"
import { Instagram, Facebook, Youtube } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-foreground text-background py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="text-3xl font-serif font-semibold tracking-wider">
              MAISON
            </Link>
            <p className="mt-4 text-background/70 text-sm leading-relaxed">
              당신의 스타일을 완성하는
              <br />
              프리미엄 패션 브랜드
            </p>
            <div className="flex gap-4 mt-6">
              <a
                href="#"
                className="w-10 h-10 border border-background/30 rounded-full flex items-center justify-center hover:bg-background hover:text-foreground transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-10 h-10 border border-background/30 rounded-full flex items-center justify-center hover:bg-background hover:text-foreground transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-10 h-10 border border-background/30 rounded-full flex items-center justify-center hover:bg-background hover:text-foreground transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-medium mb-4 text-sm tracking-wider">COMPANY</h4>
            <ul className="space-y-3 text-background/70 text-sm">
              <li>
                <Link href="#" className="hover:text-background transition-colors">
                  브랜드 소개
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-background transition-colors">
                  브랜드 스토리
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-background transition-colors">
                  팀 소개
                </Link>
              </li>
              <li>
                <Link href="/careers" className="hover:text-background transition-colors">
                  채용 정보
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-medium mb-4 text-sm tracking-wider">SUPPORT</h4>
            <ul className="space-y-3 text-background/70 text-sm">
              <li>
                <Link href="#" className="hover:text-background transition-colors">
                  고객 센터
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-background transition-colors">
                  배송 안내
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-background transition-colors">
                  교환/반품
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-background transition-colors">
                  자주 묻는 질문
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-medium mb-4 text-sm tracking-wider">LEGAL</h4>
            <ul className="space-y-3 text-background/70 text-sm">
              <li>
                <Link href="#" className="hover:text-background transition-colors">
                  이용약관
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-background transition-colors">
                  개인정보처리방침
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-background transition-colors">
                  사업자 정보
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-background/50 text-sm">© 2025 MAISON. All rights reserved.</p>
          <p className="text-background/50 text-xs">주식회사 메종 | 대표: 김서연 | 사업자등록번호: 123-45-67890</p>
        </div>
      </div>
    </footer>
  )
}
