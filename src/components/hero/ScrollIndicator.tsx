"use client";

export default function ScrollIndicator() {
  return (
    <div className="fixed bottom-6 left-6 z-20 hidden lg:flex flex-col items-center gap-2">
      <span className="text-[9px] tracking-wider text-white/30 uppercase">Scroll</span>
      <div className="h-8 w-px bg-white/10 relative overflow-hidden">
        <div 
          className="absolute top-0 left-0 w-full bg-gold/60"
          style={{
            height: "40%",
            animation: "scrollPulse 2s ease-in-out infinite"
          }}
        />
      </div>
      <div className="w-5 h-5 rounded-full border border-white/15 flex items-center justify-center">
        <span className="text-[10px] text-white/40 font-serif">N</span>
      </div>
      
      <style jsx>{`
        @keyframes scrollPulse {
          0%, 100% { transform: translateY(-100%); }
          50% { transform: translateY(250%); }
        }
      `}</style>
    </div>
  );
}