
import React from 'react';

interface PrayerScreenProps {
  onAcknowledged: () => void;
}

const PrayerScreen: React.FC<PrayerScreenProps> = ({ onAcknowledged }) => {
  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-8 md:p-12 text-center border border-stone-200 animate-fade-in">
      <h1 className="text-4xl md:text-5xl text-amber-700 mb-4 font-serif">
        🪷 Khấn Nguyện 🪷
      </h1>
      <p className="text-stone-600 mb-8 text-lg">
        Thành tâm trước khi gieo để quẻ linh ứng
      </p>

      <div className="text-left space-y-4 text-stone-700 mb-10 text-base md:text-lg italic leading-relaxed bg-stone-50/50 p-6 rounded-lg border border-stone-200">
        <p>Nguyện trên ơn Phật (đạo nào xin ơn trên đạo đó),</p>
        <p>Con tên là...</p>
        <p>Con hôm nay gieo quẻ xin hỏi về việc...</p>
        <p>
          Con xin nguyện sau khi xem quẻ xong, từ nay và mãi mãi về sau, siêng năng làm việc phước thiện, sống đạo đức, vị tha, yêu thương tất cả mọi người, yêu thương tất cả chúng sinh. Xin quẻ linh ứng.
        </p>
      </div>

      <button
        onClick={onAcknowledged}
        className="bg-amber-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-amber-700 active:scale-95 transition-all duration-300 shadow-lg shadow-amber-600/20 hover:shadow-xl hover:shadow-amber-600/30 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-opacity-50"
      >
        Bắt đầu gieo quẻ
      </button>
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

export default PrayerScreen;
