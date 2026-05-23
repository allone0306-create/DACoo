import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const NotFound: React.FC = () => {
  return (
    <main className="min-h-screen bg-[#0a0a0a] flex items-center justify-center text-center px-6">
      <div className="space-y-6">
        <span className="text-[10px] tracking-[0.5em] text-[#c5a059] uppercase block font-mono">404 / Not Found</span>
        <h1 className="text-5xl md:text-7xl font-serif-sc text-white/80 leading-none">页面未找到</h1>
        <p className="text-sm text-white/40 font-light max-w-sm mx-auto leading-relaxed">
          您访问的页面不存在，可能已被移除或链接有误。
        </p>
        <div className="pt-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs tracking-widest text-[#c5a059] hover:text-white transition-colors uppercase border border-[#c5a059]/30 px-6 py-3 hover:border-white/30"
          >
            <ArrowLeft size={12} /> 返回首页
          </Link>
        </div>
      </div>
    </main>
  );
};

export default NotFound;
