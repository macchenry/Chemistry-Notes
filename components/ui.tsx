import React from 'react';

// -- Typography & Layout Wrappers --

export const Container: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="max-w-[1000px] mx-auto bg-white p-4 sm:p-6 md:p-10 rounded-xl md:rounded-[15px] shadow-2xl my-3 md:my-5 overflow-hidden">
    {children}
  </div>
);

export const PageBackground: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="min-h-screen bg-gradient-to-br from-[#667eea] to-[#764ba2] p-3 md:p-5 leading-relaxed text-[#333]">
    {children}
  </div>
);

export const Header: React.FC = () => (
  <div className="text-center py-6 px-3 md:py-8 md:px-4 bg-gradient-to-br from-[#667eea] to-[#764ba2] text-white rounded-[10px] mb-6 md:mb-10 shadow-md">
    <h1 className="text-2xl sm:text-3xl md:text-[2.5em] font-bold mb-2 break-words">🧪 Chemical Bonding in Chemistry</h1>
    <p className="text-base sm:text-lg md:text-[1.2em] opacity-90">Complete Study Notes for High School Students</p>
    <p className="text-xs sm:text-sm md:text-[0.9em] mt-2 opacity-90">A Comprehensive Guide from Beginner to Confident</p>
  </div>
);

// -- Content Blocks --

export const Section: React.FC<{ id: string; title: string; children: React.ReactNode }> = ({ id, title, children }) => (
  <div id={id} className="my-6 md:my-10 p-4 md:p-6 bg-[#f8f9fa] border-l-4 md:border-l-[5px] border-[#667eea] rounded-lg scroll-mt-20 shadow-sm">
    <h2 className="text-[#667eea] text-xl sm:text-2xl md:text-[1.8em] font-bold mb-4 break-words">{title}</h2>
    <div className="text-sm sm:text-base md:text-lg">
      {children}
    </div>
  </div>
);

export const SubSection: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="my-5 md:my-6 md:ml-5 p-4 md:p-5 bg-white rounded-lg border-2 border-[#e9ecef] shadow-sm">
    <h3 className="text-[#764ba2] text-lg sm:text-xl md:text-[1.4em] font-bold mb-3">{title}</h3>
    <div className="text-sm sm:text-base">
      {children}
    </div>
  </div>
);

export const SubSubSection: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="my-3 md:my-4 md:ml-5 p-3 md:p-4 bg-[#fff8e1] rounded-md border-l-[3px] border-[#ffc107]">
    <h4 className="text-[#f57c00] text-base sm:text-lg md:text-[1.2em] font-bold mb-2">{title}</h4>
    <div className="text-sm sm:text-base">
      {children}
    </div>
  </div>
);

// -- Special Boxes --

export const DefinitionBox: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="bg-[#e3f2fd] p-4 md:p-5 rounded-lg border-l-4 border-[#2196f3] my-4 md:my-5 text-sm sm:text-base">
    {children}
  </div>
);

export const ExampleBox: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="bg-[#f1f8e9] p-4 md:p-5 rounded-lg border-l-4 border-[#4caf50] my-4 md:my-5 text-sm sm:text-base">
    {children}
  </div>
);

export const DiagramBox: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="bg-[#fff3e0] p-4 md:p-6 rounded-lg border-[3px] border-dashed border-[#ff9800] my-5 md:my-6 text-center overflow-hidden">
    <div className="text-[#e65100] font-bold text-lg md:text-[1.2em] mb-4">{title}</div>
    <div className="overflow-x-auto w-full flex justify-center">
      {children}
    </div>
  </div>
);

export const KeyPoint: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="bg-[#ffebee] p-4 rounded-lg border-l-4 border-[#f44336] my-4 font-medium text-sm sm:text-base">
    {children}
  </div>
);

export const MemoryTip: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="bg-[#e0f2f1] p-4 rounded-lg border-l-4 border-[#009688] my-4 italic text-sm sm:text-base">
    {children}
  </div>
);

export const Analogy: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="bg-[#fff9c4] p-4 md:p-5 rounded-lg border-2 border-dotted border-[#fbc02d] my-4 md:my-5 text-sm sm:text-base">
    <div className="text-[#f57f17] font-bold mb-2">🎯 Real-Life Analogy:</div>
    {children}
  </div>
);

export const Formula: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="bg-[#e8eaf6] p-2 px-4 rounded md:inline-block my-2 font-mono text-sm sm:text-[1.1em] text-[#3f51b5] break-all md:break-normal">
    {children}
  </div>
);

export const TOCLink: React.FC<{ href: string; label: string; strong?: string }> = ({ href, label, strong }) => {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="py-3 md:py-2 border-b border-[#ddd]">
      <a 
        href={href} 
        onClick={handleClick}
        className="block w-full text-[#667eea] no-underline transition-all duration-300 hover:text-[#764ba2] hover:pl-2 hover:font-bold cursor-pointer text-sm sm:text-base"
      >
        {strong && <strong>{strong}</strong>} {label}
      </a>
    </div>
  );
};