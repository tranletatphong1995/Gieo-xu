
import React from 'react';
import DivinationTool from './components/DivinationTool';

const App: React.FC = () => {
  return (
    <div className="bg-stone-100 min-h-screen flex items-center justify-center p-4 text-stone-800 bg-cover bg-center" style={{backgroundImage: "url('https://picsum.photos/1920/1080?blur=5&grayscale')"}}>
        <div className="absolute inset-0 bg-stone-100/70 backdrop-blur-sm"></div>
        <main className="relative w-full max-w-lg mx-auto transition-opacity duration-700 ease-in-out">
            <DivinationTool />
        </main>
    </div>
  );
};

export default App;