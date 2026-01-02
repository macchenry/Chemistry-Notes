import React from 'react';

const Element: React.FC<{ symbol: string; name: string; number: number; colorClass: string; colStart?: string }> = ({ 
  symbol, name, number, colorClass, colStart 
}) => (
  <div className={`p-1.5 md:p-2 text-center rounded text-sm md:text-[0.9em] font-bold ${colorClass} ${colStart ? colStart : ''} transition-transform hover:scale-105 shadow-sm`}>
    <span className="block text-xs opacity-70 leading-none mb-0.5">{number}</span>
    <span className="block text-lg md:text-xl leading-tight">{symbol}</span>
    <span className="hidden sm:block text-[10px] md:text-xs font-normal mt-0.5">{name}</span>
  </div>
);

export const PeriodicTable: React.FC = () => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-1.5 p-2 md:p-4 bg-white rounded-lg my-5 overflow-x-auto min-w-[300px]">
      <Element number={1} symbol="H" name="Hydrogen" colorClass="bg-[#ffcdd2]" />
      <div className="hidden md:block col-span-6"></div> {/* Spacer for large screens */}
      {/* Spacer for sm screens (4 cols): Need 2 spacers if row 1 has H and He */}
      <div className="hidden sm:block md:hidden col-span-2"></div>
      
      <Element number={2} symbol="He" name="Helium" colorClass="bg-[#b2dfdb]" />
      
      <Element number={3} symbol="Li" name="Lithium" colorClass="bg-[#ffcdd2]" />
      <Element number={4} symbol="Be" name="Beryllium" colorClass="bg-[#f8bbd0]" />
      <Element number={5} symbol="B" name="Boron" colorClass="bg-[#e1bee7]" />
      <Element number={6} symbol="C" name="Carbon" colorClass="bg-[#d1c4e9]" />
      <Element number={7} symbol="N" name="Nitrogen" colorClass="bg-[#c5cae9]" />
      <Element number={8} symbol="O" name="Oxygen" colorClass="bg-[#bbdefb]" />
      <Element number={9} symbol="F" name="Fluorine" colorClass="bg-[#b3e5fc]" />
      <Element number={10} symbol="Ne" name="Neon" colorClass="bg-[#b2dfdb]" />
      
      <Element number={11} symbol="Na" name="Sodium" colorClass="bg-[#ffcdd2]" />
      <Element number={12} symbol="Mg" name="Magnesium" colorClass="bg-[#f8bbd0]" />
      <Element number={13} symbol="Al" name="Aluminum" colorClass="bg-[#e1bee7]" />
      <Element number={14} symbol="Si" name="Silicon" colorClass="bg-[#d1c4e9]" />
      <Element number={15} symbol="P" name="Phosphorus" colorClass="bg-[#c5cae9]" />
      <Element number={16} symbol="S" name="Sulfur" colorClass="bg-[#bbdefb]" />
      <Element number={17} symbol="Cl" name="Chlorine" colorClass="bg-[#b3e5fc]" />
      <Element number={18} symbol="Ar" name="Argon" colorClass="bg-[#b2dfdb]" />
      
      <Element number={19} symbol="K" name="Potassium" colorClass="bg-[#ffcdd2]" />
      <Element number={20} symbol="Ca" name="Calcium" colorClass="bg-[#f8bbd0]" />
      <div className="col-span-1 md:col-span-6 sm:col-span-2 hidden sm:block bg-gray-50 rounded flex items-center justify-center text-xs text-gray-400 p-2">
        ...
      </div>
    </div>
  );
};