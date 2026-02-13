import React, { useEffect, useState } from 'react';

interface StudioIntroProps {
  onComplete: () => void;
}

export const StudioIntro: React.FC<StudioIntroProps> = ({ onComplete }) => {
  const [showLogo, setShowLogo] = useState(false);

  useEffect(() => {
    // 1. Início: Tela Preta (Logo invisível inicialmente)

    // 2. Fade In: Logo aparece após 1 segundo de tela preta
    const fadeIn = setTimeout(() => setShowLogo(true), 1000);
    
    // 3. Fade Out: Logo começa a sumir aos 4.5 segundos (Fica visível por ~3.5s)
    const fadeOut = setTimeout(() => setShowLogo(false), 4500);

    // 4. Fim: Troca para o Loading após 6 segundos (Garante que voltou para o preto antes de trocar)
    const end = setTimeout(onComplete, 6000);

    return () => {
      clearTimeout(fadeIn);
      clearTimeout(fadeOut);
      clearTimeout(end);
    };
  }, [onComplete]);

  return (
    // Fundo fixo preto (slate-900) que cobre tudo
    <div className="fixed inset-0 z-[1000] bg-slate-900 flex flex-col items-center justify-center w-full h-full overflow-hidden">
      
      {/* Container do Logo que controla a opacidade (Fade In/Out) */}
      <div 
        className={`flex flex-col items-center justify-center transition-opacity duration-1000 ease-in-out transform ${showLogo ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}
      >
        {/* Logo Icon */}
        <div className="w-28 h-28 bg-gradient-to-br from-sky-500 to-blue-700 rounded-3xl flex items-center justify-center shadow-[0_0_50px_rgba(56,189,248,0.4)] mb-6 transform rotate-3 border border-sky-400/30 mx-auto">
          <span className="text-7xl font-black text-white tracking-tighter drop-shadow-md select-none">M</span>
        </div>
        
        {/* Text */}
        {/* Adicionado 'mr-[-0.4em]' para compensar o tracking (espaçamento entre letras) que empurra o texto para a esquerda visualmente */}
        <h1 className="text-4xl font-black text-white tracking-[0.4em] uppercase drop-shadow-lg text-center mr-[-0.4em] select-none">
          Mix<span className="text-sky-400">Studios</span>
        </h1>
        
        {/* Decorative Line */}
        <div className="w-16 h-1.5 bg-sky-500 mt-6 rounded-full shadow-[0_0_15px_rgba(56,189,248,0.8)] mx-auto"></div>
        
        <p className="mt-8 text-xs text-slate-500 font-bold tracking-[0.2em] uppercase opacity-50 text-center select-none">
          Presents
        </p>
      </div>
    </div>
  );
};