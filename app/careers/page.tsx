import Link from "next/link"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { ArrowLeft, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"

// MD 형식의 채용 정보 데이터
const recruitmentData = {
  title: "채용 정보",
  subtitle: "MAISON과 함께 성장할 인재를 찾습니다",
  positions: [
    {
      id: 1,
      title: "패션 디자이너",
      department: "디자인팀",
      type: "정규직",
      location: "서울시 강남구",
      deadline: "2025-03-31",
      requirements: `## 자격 요건

### 필수 요건
- 패션 디자인 관련 학사 학위 또는 동등한 경력
- 패션 디자인 경력 3년 이상
- Adobe Creative Suite (Illustrator, Photoshop) 활용 능력
- 트렌드 분석 및 컬렉션 기획 능력
- 프리미엄 브랜드 경험 우대

### 우대 사항
- 해외 유학 또는 해외 브랜드 근무 경험
- 패턴 메이킹 및 패턴 제작 경험
- 원단 소싱 및 제조업체 협업 경험
- 포트폴리오 제출 필수

## 담당 업무
- 시즌별 컬렉션 기획 및 디자인
- 트렌드 리서치 및 시장 분석
- 원단 선정 및 샘플 제작 관리
- 제조업체와의 협업 및 품질 관리
- 브랜드 아이덴티티에 맞는 디자인 개발`,
    },
    {
      id: 2,
      title: "마케팅 매니저",
      department: "마케팅팀",
      type: "정규직",
      location: "서울시 강남구",
      deadline: "2025-03-31",
      requirements: `## 자격 요건

### 필수 요건
- 마케팅 관련 학사 학위 또는 동등한 경력
- 패션/럭셔리 브랜드 마케팅 경력 5년 이상
- 디지털 마케팅 전략 수립 및 실행 경험
- 소셜 미디어 마케팅 및 인플루언서 마케팅 경험
- 데이터 분석 및 성과 측정 능력

### 우대 사항
- 글로벌 브랜드 마케팅 경험
- CRM 및 고객 데이터 분석 경험
- 이벤트 기획 및 PR 경험
- 영어 커뮤니케이션 능력 (TOEIC 800점 이상)

## 담당 업무
- 브랜드 마케팅 전략 수립 및 실행
- 디지털 마케팅 캠페인 기획 및 운영
- 소셜 미디어 콘텐츠 기획 및 관리
- 인플루언서 협업 및 파트너십 관리
- 마케팅 성과 분석 및 리포트 작성`,
    },
    {
      id: 3,
      title: "패션 스타일리스트",
      department: "스타일링팀",
      type: "정규직",
      location: "서울시 강남구",
      deadline: "2025-03-31",
      requirements: `## 자격 요건

### 필수 요건
- 패션 관련 학사 학위 또는 동등한 경력
- 패션 스타일링 경력 2년 이상
- 패션 트렌드에 대한 깊은 이해
- 고객 상담 및 스타일링 서비스 경험
- 사진 촬영 및 스타일링 경험

### 우대 사항
- 매장 판매 및 고객 서비스 경험
- 패션 에디터 또는 스타일리스트 포트폴리오 보유
- 셀럽 또는 인플루언서 스타일링 경험
- 패션 쇼 및 이벤트 스타일링 경험

## 담당 업무
- 매장 고객 스타일링 서비스 제공
- 룩북 및 캠페인 스타일링
- 패션 쇼 및 이벤트 스타일링
- 트렌드 분석 및 스타일 가이드 제작
- 고객 피드백 수집 및 서비스 개선`,
    },
  ],
}

// MD 텍스트를 HTML로 변환하는 간단한 함수
function parseMarkdown(text: string) {
  const lines = text.split("\n")
  let html = ""
  let inList = false

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]
    const isListItem = line.startsWith("- ")
    const nextIsListItem = i < lines.length - 1 && lines[i + 1].startsWith("- ")

    // 리스트 시작
    if (isListItem && !inList) {
      html += "<ul class='list-disc ml-6 mb-4 space-y-2'>"
      inList = true
    }

    // 리스트 종료
    if (!isListItem && inList) {
      html += "</ul>"
      inList = false
    }

    // 헤딩 처리
    if (line.startsWith("## ")) {
      html += `<h2 class="text-2xl font-serif font-medium mt-8 mb-4">${line.replace("## ", "")}</h2>`
    } else if (line.startsWith("### ")) {
      html += `<h3 class="text-xl font-medium mt-6 mb-3">${line.replace("### ", "")}</h3>`
    } else if (isListItem) {
      // 리스트 아이템
      html += `<li class="leading-relaxed">${line.replace("- ", "")}</li>`
      // 다음 줄이 리스트가 아니면 리스트 종료
      if (!nextIsListItem) {
        html += "</ul>"
        inList = false
      }
    } else if (line.trim() === "") {
      // 빈 줄은 무시 (스타일링으로 처리)
      continue
    } else if (!isListItem) {
      // 일반 텍스트
      html += `<p class="mb-3 leading-relaxed text-muted-foreground">${line}</p>`
    }
  }

  // 리스트가 끝나지 않았으면 닫기
  if (inList) {
    html += "</ul>"
  }

  return html
}

export default function CareersPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-6">
          {/* Header */}
          <div className="mb-12">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              홈으로 돌아가기
            </Link>
            <h1 className="font-serif text-4xl md:text-5xl font-medium mb-4">{recruitmentData.title}</h1>
            <p className="text-muted-foreground text-lg">{recruitmentData.subtitle}</p>
          </div>

          {/* Positions List */}
          <div className="space-y-8">
            {recruitmentData.positions.map((position) => (
              <div
                key={position.id}
                className="border border-border rounded-lg p-8 hover:border-foreground/20 transition-all duration-300"
              >
                <div className="mb-6">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
                    <div>
                      <h2 className="font-serif text-3xl font-medium mb-2">{position.title}</h2>
                      <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
                        <span className="px-3 py-1 bg-secondary rounded-full">{position.department}</span>
                        <span className="px-3 py-1 bg-secondary rounded-full">{position.type}</span>
                        <span className="px-3 py-1 bg-secondary rounded-full">{position.location}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground mb-1">마감일</p>
                      <p className="font-medium">{position.deadline}</p>
                    </div>
                  </div>
                </div>

                {/* Requirements - MD 형식으로 표시 */}
                <div
                  className="prose prose-sm max-w-none text-foreground"
                  dangerouslySetInnerHTML={{ __html: parseMarkdown(position.requirements) }}
                />

                {/* Apply Button */}
                <div className="mt-8 pt-6 border-t border-border">
                  <Button className="rounded-full px-8" size="lg">
                    <Mail className="mr-2 w-4 h-4" />
                    지원하기
                  </Button>
                </div>
              </div>
            ))}
          </div>

          {/* Contact Info */}
          <div className="mt-16 p-8 bg-secondary rounded-lg">
            <h3 className="font-serif text-2xl font-medium mb-4">문의사항</h3>
            <p className="text-muted-foreground mb-4">
              채용 관련 문의사항이 있으시면 아래 이메일로 연락주시기 바랍니다.
            </p>
            <a
              href="mailto:careers@maison.com"
              className="inline-flex items-center gap-2 text-foreground hover:text-muted-foreground transition-colors"
            >
              <Mail className="w-4 h-4" />
              careers@maison.com
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

