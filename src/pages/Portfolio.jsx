export default function Portfolio() {
  const project = {
    name: "꼬꼬면",
    description:
      "꼬꼬면은 '꼬리에 꼬리를 무는 면접'이라는 뜻을 가지고 있습니다. \n 면접을 통해 취업을 준비하는 사람들을 위한 서비스를 제공합니다. \n AI를 활용하여 모의 면접 서비스가 주요 기능이며, 그 외에도 구직자가 취업 과정에서 가지는 문제들을 해결하기 위해서 AI 채용공고 적합도 분석 등 다양한 기능을 제공합니다.",
    imageUrl: "/kokomen.png",
    siteUrl: "https://kokomen.kr",
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold text-slate-900 mb-4">포트폴리오</h1>
        <p className="text-xl text-slate-600">
          우리가 만들어온 프로젝트들을 소개합니다
        </p>
      </div>

      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Project Image Placeholder */}
          <div className="relative h-[500px] bg-orange-500">
            <div className="absolute inset-0 flex items-center justify-center">
              <img
                src="/kokomen.png"
                alt="꼬꼬면"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Project Details */}
          <div className="p-8 md:p-12">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              {project.name}
            </h2>
            <p className="text-lg text-slate-700 leading-relaxed mb-8">
              {project.description}
            </p>

            {/* Project Features */}
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="bg-slate-50 rounded-lg p-6">
                <h3 className="font-semibold text-slate-900 mb-2 flex items-center">
                  <span className="text-2xl mr-2">✨</span>
                  주요 기능
                </h3>
                <ul className="text-slate-700 space-y-2">
                  <li>• 직관적인 사용자 인터페이스</li>
                  <li>• 빠른 성능과 반응성</li>
                  <li>• 모던한 디자인</li>
                </ul>
              </div>
              <div className="bg-slate-50 rounded-lg p-6">
                <h3 className="font-semibold text-slate-900 mb-2 flex items-center">
                  <span className="text-2xl mr-2">🛠️</span>
                  사용 기술
                </h3>
                <ul className="text-slate-700 space-y-2">
                  <li>• Three.js</li>
                  <li>• Next.js</li>
                  <li>• Spring Boot</li>
                  <li>• AWS Bedrock</li>
                </ul>
              </div>
            </div>

            {/* Visit Site Button */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={project.siteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 bg-orange-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-orange-700 transition-colors text-center shadow-lg hover:shadow-xl"
              >
                사이트 방문하기 →
              </a>
            </div>
          </div>
        </div>

        {/* Additional Projects Placeholder */}
        <div className="mt-12 text-center">
          <p className="text-slate-600 mb-4">
            더 많은 프로젝트가 준비 중입니다
          </p>
          <div className="flex justify-center space-x-4">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="w-24 h-24 bg-slate-200 rounded-lg flex items-center justify-center text-slate-400"
              >
                <span className="text-2xl">📦</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
