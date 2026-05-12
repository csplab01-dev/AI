import React from "react";
import Image from "next/image";

const CheckIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="3"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="check-icon"
  >
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const FeatureIcon = ({ type }: { type: string }) => {
  switch (type) {
    case "assistant":
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 3a9 9 0 0 1 9 9 9 9 0 0 1-9 9 9 9 0 0 1-9-9 9 9 0 0 1 9-9Z" />
          <path d="M12 8v4l3 3" />
        </svg>
      );
    case "grammar":
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="m5 15 7-7 7 7" />
        </svg>
      );
    case "voice":
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
          <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
          <line x1="12" y1="19" x2="12" y2="22" />
        </svg>
      );
    case "language":
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10" />
          <line x1="2" y1="12" x2="22" y2="12" />
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
      );
    case "template":
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
          <line x1="3" y1="9" x2="21" y2="9" />
          <line x1="9" y1="21" x2="9" y2="9" />
        </svg>
      );
    case "collab":
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );
    default:
      return null;
  }
};

export default function Home() {
  return (
    <div className="landing-page">
      {/* Header */}
      <header className="header">
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
          <a href="#" className="logo" id="logo">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="currentColor" />
              <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>Tonecraft AI</span>
          </a>
          <nav className="nav">
            <a href="#features" className="nav-link">Features</a>
            <a href="#pricing" className="nav-link">Pricing</a>
            <a href="#" className="nav-link">Templates</a>
            <a href="#" className="nav-link">FAQ</a>
          </nav>
          <div className="auth-buttons">
            <a href="#" className="btn-login">Log In</a>
            <a href="#" className="btn-primary" id="get-started-nav">Get Started</a>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="hero">
          <div className="container hero-content fade-in">
            <h1>AI와 함께 더 빠르게<br />더 잘 쓰세요</h1>
            <p>
              아이디어를 몇 초 만에 완성된 콘텐츠로 바꿔보세요. Luminous Clarity 기술이 적용된 
              스마트한 에디터가 당신의 창의력을 증폭시킵니다.
            </p>
            <div className="hero-actions">
              <a href="#" className="btn-primary" id="hero-start-btn">무료 체험 시작</a>
              <a href="#" className="btn-outline" id="hero-demo-btn">데모 보기</a>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="features" id="features">
          <div className="container">
            <div className="section-header fade-in">
              <h2>완벽한 글쓰기를 위한 모든 것</h2>
              <p>강력한 AI가 탑재된 기능들로 작업 속도를 극대화하세요.</p>
            </div>
            <div className="features-grid">
              {[
                { 
                  icon: "assistant", 
                  title: "AI 글쓰기 어시스턴트", 
                  desc: "클릭 한 번으로 콘텐츠 생성. 생각나는 대로 적으면 알아서 문장으로 만들어줍니다." 
                },
                { 
                  icon: "grammar", 
                  title: "언제나 완벽한 문법", 
                  desc: "실시간으로 맞춤법, 띄어쓰기, 문맥 오류를 잡아내어 전문가 수준의 글을 완성합니다." 
                },
                { 
                  icon: "voice", 
                  title: "브랜드 목소리에 맞게 조절", 
                  desc: "격식 있게, 친근하게, 유머러스하게. 원하는 톤앤매너로 글의 분위기를 즉시 변경합니다." 
                },
                { 
                  icon: "language", 
                  title: "50개 이상 언어 지원", 
                  desc: "언어의 장벽 없이 전 세계 고객을 대상으로 글을 작성하고 번역하세요." 
                },
                { 
                  icon: "template", 
                  title: "100개 이상 템플릿", 
                  desc: "블로그 포스트, 이메일, 소셜 미디어 등 바로 쓸 수 있는 다양한 템플릿을 제공합니다." 
                },
                { 
                  icon: "collab", 
                  title: "실시간 동시 작업", 
                  desc: "팀원들과 함께 실시간으로 문서를 편집하고 아이디어를 나누세요." 
                },
              ].map((feature, i) => (
                <div key={i} className={`feature-card fade-in delay-${(i % 2) + 1}`}>
                  <div className="feature-icon">
                    <FeatureIcon type={feature.icon} />
                  </div>
                  <h3>{feature.title}</h3>
                  <p>{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section className="pricing" id="pricing">
          <div className="container">
            <div className="section-header fade-in">
              <h2>단순하고 투명한 요금제</h2>
              <p>필요에 맞는 플랜을 선택하세요.</p>
            </div>

            <div className="pricing-toggle fade-in">
              <div className="toggle-bg">
                <button className="toggle-btn active">Monthly</button>
                <button className="toggle-btn">Yearly (-20%)</button>
              </div>
            </div>

            <div className="pricing-grid">
              {/* Free Plan */}
              <div className="pricing-card fade-in delay-1">
                <div className="plan-name">Free</div>
                <div className="plan-price">$0<span>/월</span></div>
                <p className="plan-desc">가볍게 시작해보세요.</p>
                <ul className="plan-features">
                  <li><CheckIcon /> 월 5개 문서 생성</li>
                  <li><CheckIcon /> 기본 문법 검사</li>
                  <li><CheckIcon /> 이메일 지원</li>
                </ul>
                <a href="#" className="btn-outline" style={{ textAlign: 'center' }}>Start Free</a>
              </div>

              {/* Pro Plan */}
              <div className="pricing-card featured fade-in">
                <div className="badge">가장 인기</div>
                <div className="plan-name">Pro</div>
                <div className="plan-price">$19<span>/월</span></div>
                <p className="plan-desc">본격적인 창작자를 위해.</p>
                <ul className="plan-features">
                  <li><CheckIcon /> 무제한 문서 생성</li>
                  <li><CheckIcon /> 고급 AI 모델 적용</li>
                  <li><CheckIcon /> 우선 고객 지원</li>
                  <li><CheckIcon /> API 접근 권한</li>
                </ul>
                <a href="#" className="btn-primary" style={{ textAlign: 'center' }}>Upgrade to Pro</a>
              </div>

              {/* Enterprise Plan */}
              <div className="pricing-card fade-in delay-2">
                <div className="plan-name">Enterprise</div>
                <div className="plan-price">$49<span>/월</span></div>
                <p className="plan-desc">대규모 팀을 위한 완벽한 솔루션.</p>
                <ul className="plan-features">
                  <li><CheckIcon /> Pro 전체 기능 포함</li>
                  <li><CheckIcon /> 맞춤 AI 학습 데이터 제공</li>
                  <li><CheckIcon /> 전담 어카운트 매니저</li>
                  <li><CheckIcon /> SSO 및 고급 보안</li>
                </ul>
                <a href="#" className="btn-outline" style={{ textAlign: 'center' }}>Contact Sales</a>
              </div>
            </div>
          </div>
        </section>

        {/* Footer CTA Section */}
        <section className="footer-cta">
          <div className="container fade-in">
            <h2>글쓰기를 혁신할 준비가 되셨나요?</h2>
            <p>10,000명 이상의 작가와 함께하세요. 더 빠르고 더 나은 콘텐츠를 지금 만들어보세요.</p>
            <a href="#" className="btn-primary" id="footer-cta-btn" style={{ padding: '1rem 2.5rem', fontSize: '1.1rem' }}>무료 체험 시작</a>
            <p style={{ marginTop: '1rem', fontSize: '0.9rem', color: '#6b7280' }}>신용카드 필요 없음 · 14일 무료</p>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <a href="#" className="logo" style={{ fontSize: '1.1rem' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="currentColor" />
                <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>Tonecraft AI</span>
            </a>
            <div className="footer-links">
              <a href="#" className="nav-link">Privacy Policy</a>
              <a href="#" className="nav-link">Terms of Service</a>
              <a href="#" className="nav-link">Help Center</a>
              <a href="#" className="nav-link">Twitter</a>
              <a href="#" className="nav-link">LinkedIn</a>
            </div>
          </div>
          <div className="footer-copyright">
            © 2024 Tonecraft AI. Crafting clarity with intelligence.
          </div>
        </div>
      </footer>
    </div>
  );
}
