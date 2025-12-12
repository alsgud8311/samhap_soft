import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Hero Section */}
      <section className="text-center mb-24">
        <div className="flex flex-col gap-10">
          <img
            src="/samhap.png"
            alt="삼합소프트"
            className="w-[300px] mx-auto"
          />
          <div>
            <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6">
              소프트웨어의 환상 조합
              <br />
              <span className="text-orange-600">삼합소프트</span>
            </h1>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto mb-8">
              삼합소프트는 새로운 아이디어를 현실로 만들어가는 팀입니다.
              <br />
              다양한 도전을 통해 의미 있는 솔루션을 만들어갑니다.
            </p>
          </div>
        </div>
        <Link
          to="/portfolio"
          className="inline-block bg-orange-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-orange-700 transition-colors shadow-lg hover:shadow-xl"
        >
          포트폴리오 보기
        </Link>
      </section>

      {/* About Section */}
      <section className="mb-24">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div>
            <h2 className="text-4xl font-bold text-slate-900 mb-6">
              회사 소개
            </h2>
            <div className="space-y-5 text-slate-700 leading-relaxed text-lg">
              <p>
                삼합소프트는 2020년 설립된 소프트웨어 개발 스타트업입니다.
                우리는 웹 애플리케이션, 모바일 서비스, 엔터프라이즈 솔루션 등
                다양한 분야에서 프로젝트를 진행해왔습니다. 특히 사용자 경험을
                중시하며, 실용적이고 효율적인 솔루션을 개발하는 것을 목표로
                합니다.
              </p>
              <p>
                저희 팀은 프론트엔드부터 백엔드, 인프라까지 전 영역을 다루는
                풀스택 개발자들로 구성되어 있습니다. 각자의 전문 분야에서 깊이
                있는 지식을 가지고 있으면서도, 새로운 기술에 대한 학습과 도전을
                두려워하지 않습니다. 매일 새로운 문제를 해결하고, 더 나은 방법을
                찾아 나가는 것이 우리의 일상입니다.
              </p>
              <p>
                저희는 각 프로젝트마다 고객의 비즈니스 목표를 정확히 이해하고,
                실현할 수 있는 최적의 기술적 해결책을 제시하는 것이 우리의
                강점입니다.
              </p>
              <p>
                앞으로도 우리는 끊임없이 도전하고 성장하며, 고객과 함께 가치를
                만들어가는 회사가 되겠습니다. 새로운 프로젝트와 파트너를 항상
                환영합니다.
              </p>
            </div>
          </div>
          <div className="bg-orange-600 rounded-2xl p-10 text-white shadow-2xl">
            <h3 className="text-3xl font-bold mb-8">핵심 가치</h3>
            <ul className="space-y-6">
              <li className="flex items-start">
                <span className="text-5xl mr-4">🚀</span>
                <div>
                  <h4 className="text-xl font-bold mb-2">빠른 실행</h4>
                  <p className="text-base opacity-90">
                    혁신적인 아이디어를 빠르게 검증하고 실행합니다
                  </p>
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-5xl mr-4">💡</span>
                <div>
                  <h4 className="text-xl font-bold mb-2">사용자 중심</h4>
                  <p className="text-base opacity-90">
                    사용자의 니즈를 정확히 파악하고 해결합니다
                  </p>
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-5xl mr-4">🌟</span>
                <div>
                  <h4 className="text-xl font-bold mb-2">지속적 성장</h4>
                  <p className="text-base opacity-90">
                    끊임없이 학습하고 개선해 나갑니다
                  </p>
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-5xl mr-4">🤝</span>
                <div>
                  <h4 className="text-xl font-bold mb-2">협업과 신뢰</h4>
                  <p className="text-base opacity-90">
                    팀워크와 신뢰를 바탕으로 성과를 만들어냅니다
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="text-center bg-orange-600 rounded-2xl p-12 text-white">
        <h2 className="text-3xl font-bold mb-4">함께 만들어가요</h2>
        <p className="text-lg mb-6 opacity-90">
          새로운 프로젝트와 협업을 기다리고 있습니다.
        </p>
        <Link
          to="/portfolio"
          className="inline-block bg-white text-orange-600 px-8 py-3 rounded-lg font-semibold hover:bg-slate-100 transition-colors"
        >
          포트폴리오 보기
        </Link>
      </section>
    </div>
  );
}
