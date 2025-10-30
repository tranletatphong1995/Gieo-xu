import React from 'react';
import type { LineValue, LineProperties } from '../types';

interface HexagramLineProps {
  lineValue: LineValue;
  lineNumber: number;
}

const getLineProperties = (value: LineValue): LineProperties => {
  switch (value) {
    case 6:
      return { type: 'yin', isChanging: true, name: 'Lão Âm', symbol: 'X' };
    case 7:
      return { type: 'yang', isChanging: false, name: 'Thiếu Dương', symbol: ' ' };
    case 8:
      return { type: 'yin', isChanging: false, name: 'Thiếu Âm', symbol: ' ' };
    case 9:
      return { type: 'yang', isChanging: true, name: 'Lão Dương', symbol: 'O' };
  }
};

const HexagramLine: React.FC<HexagramLineProps> = ({ lineValue, lineNumber }) => {
  const properties = getLineProperties(lineValue);
  const colorClass = properties.isChanging ? 'bg-red-600' : 'bg-stone-800';

  const lineVisual = (
    <div className="w-32 h-6 flex items-center">
      {properties.type === 'yang' ? (
        <div className={`w-full h-2 rounded-full ${colorClass}`}></div>
      ) : (
        <div className="w-full h-6 flex justify-between items-center">
          <div className={`w-[45%] h-2 rounded-full ${colorClass}`}></div>
          <div className={`w-[45%] h-2 rounded-full ${colorClass}`}></div>
        </div>
      )}
    </div>
  );

  return (
    <div className="w-full max-w-xs mx-auto py-1 animate-line-in">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-stone-500 w-16 text-left">
          Hào {lineNumber}
        </span>
        
        {lineVisual}

        <div className="w-16 text-right">
          <span className={`font-bold text-lg ${properties.isChanging ? 'text-red-600' : 'text-stone-400'}`}>
            {properties.symbol}
          </span>
          <span className="text-xs text-stone-500 block">{properties.name}</span>
        </div>
      </div>
      <style>{`
        @keyframes line-in {
          from { opacity: 0; transform: scale(0.8); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-line-in {
          animation: line-in 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
        }
      `}</style>
    </div>
  );
};

export default HexagramLine;