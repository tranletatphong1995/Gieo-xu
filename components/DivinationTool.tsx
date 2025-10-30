import React, { useState, useCallback } from 'react';
import type { Line, LineValue } from '../types';
import HexagramLine from './HexagramLine';
import YinYangIcon from './icons/YinYangIcon';

const YIN_VALUE = 2;
const YANG_VALUE = 3;

const DivinationTool: React.FC = () => {
  const [lines, setLines] = useState<Line[]>([]);
  const [isCasting, setIsCasting] = useState(false);

  const castLine = useCallback((): LineValue => {
    let totalValue = 0;
    for (let i = 0; i < 3; i++) {
      const randomByte = new Uint8Array(1);
      window.crypto.getRandomValues(randomByte);
      totalValue += (randomByte[0] < 128) ? YIN_VALUE : YANG_VALUE;
    }
    return totalValue as LineValue;
  }, []);

  const handleCastClick = useCallback(() => {
    if (lines.length >= 6) {
      setLines([]);
      return;
    }

    setIsCasting(true);
    setTimeout(() => {
      const newLineValue = castLine();
      const newLine: Line = { value: newLineValue, id: Date.now() + lines.length };
      setLines(prevLines => [...prevLines, newLine]);
      setIsCasting(false);
    }, 300);
  }, [lines.length, castLine]);
  

  const currentLineIndex = lines.length;
  const isComplete = currentLineIndex >= 6;
  const buttonText = isComplete ? 'Gieo lại quẻ mới' : `Gieo Hào ${currentLineIndex + 1}`;

  return (
    <div className="w-full bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-8 text-center border border-stone-200 animate-fade-in">
        <div className="flex justify-center items-center gap-4 mb-4">
            <YinYangIcon className="w-12 h-12 text-black" />
            <h1 className="text-3xl font-bold font-serif text-stone-800">
                Gieo Quẻ Dịch
            </h1>
        </div>
        
        <p className="text-stone-600 mb-8 min-h-[1.5rem]">
            {isComplete ? 'Quẻ đã lập xong. Chúc bạn vạn sự hanh thông.' : `Nhấn nút để gieo Hào ${currentLineIndex + 1}.`}
        </p>

        <div id="hexagram-container" className="mt-8 mb-8 space-y-3 flex flex-col-reverse items-center justify-center min-h-[300px] bg-stone-50/80 p-4 rounded-lg border border-stone-200">
             {lines.map((line, index) => (
                <HexagramLine key={line.id} lineValue={line.value} lineNumber={index + 1} />
            ))}
            {lines.length === 0 && (
              <div className="flex-grow flex items-center justify-center">
                <p className="text-stone-400">Quẻ của bạn sẽ hiện ở đây</p>
              </div>
            )}
        </div>
        
        <div className="flex justify-center">
            <button 
                id="castButton" 
                onClick={handleCastClick}
                disabled={isCasting}
                className="bg-amber-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-amber-700 active:scale-95 transition-all duration-300 shadow-lg shadow-amber-600/20 hover:shadow-xl hover:shadow-amber-600/30 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-opacity-50 min-w-[200px] disabled:bg-stone-400 disabled:cursor-not-allowed"
            >
                {isCasting ? 'Đang gieo...' : buttonText}
            </button>
        </div>
        
        <footer className="text-center mt-6 text-stone-500 text-sm">
            <p>Sử dụng thuật toán ngẫu nhiên an toàn để đảm bảo tính khách quan.</p>
        </footer>
        <style>{`
            @keyframes fade-in {
              from { opacity: 0; transform: translateY(10px); }
              to { opacity: 1; transform: translateY(0); }
            }
            .animate-fade-in {
              animation: fade-in 0.7s ease-out forwards;
            }
        `}</style>
    </div>
  );
};

export default DivinationTool;