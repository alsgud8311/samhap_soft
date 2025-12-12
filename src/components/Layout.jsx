import { Link } from "react-router-dom";

export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="bg-white/80 backdrop-blur-sm border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-16 gap-10">
            <Link
              to="/"
              className="flex items-center gap-2 text-2xl font-bold text-slate-900 hover:text-slate-700 transition-colors"
            >
              <img src="/samhap.png" alt="삼합소프트" className="w-[50px]" />
              삼합소프트
            </Link>
            <div className="flex space-x-8">
              <Link
                to="/"
                className="text-slate-700 hover:text-slate-900 font-medium transition-colors"
              >
                홈
              </Link>
              <Link
                to="/portfolio"
                className="text-slate-700 hover:text-slate-900 font-medium transition-colors"
              >
                포트폴리오
              </Link>
            </div>
          </div>
        </div>
      </nav>
      <main>{children}</main>
    </div>
  );
}
