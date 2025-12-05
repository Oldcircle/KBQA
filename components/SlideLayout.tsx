import React from 'react';

interface SlideLayoutProps {
  title: string;
  subtitle?: string;
  currentSlide: number;
  totalSlides: number;
  children: React.ReactNode;
  bgClass?: string;
}

const SlideLayout: React.FC<SlideLayoutProps> = ({ 
  title, 
  subtitle, 
  currentSlide, 
  totalSlides, 
  children,
  bgClass = "bg-white"
}) => {
  return (
    <div className={`w-full h-full flex flex-col ${bgClass} relative overflow-hidden`}>
      {/* Slide Header */}
      <div className="px-8 py-6 border-b border-gray-100 flex justify-between items-end bg-white/50 backdrop-blur-sm z-10">
        <div>
          <h2 className="text-3xl font-bold text-slate-800 tracking-tight">{title}</h2>
          {subtitle && <p className="text-slate-500 text-lg mt-1 font-medium">{subtitle}</p>}
        </div>
        <div className="text-4xl font-black text-slate-100 select-none">
          {currentSlide < 10 ? `0${currentSlide}` : currentSlide}
        </div>
      </div>

      {/* Slide Content */}
      <div className="flex-grow overflow-y-auto px-8 py-6">
        <div className="max-w-7xl mx-auto h-full flex flex-col justify-center">
            {children}
        </div>
      </div>

      {/* Slide Footer / Progress */}
      <div className="h-1 bg-gray-100 w-full">
        <div 
          className="h-full bg-blue-600 transition-all duration-300 ease-out"
          style={{ width: `${(currentSlide / totalSlides) * 100}%` }}
        ></div>
      </div>
    </div>
  );
};

export default SlideLayout;