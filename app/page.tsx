import Image from 'next/image';

export default function ComingSoon() {
  return (
    <main className="min-h-screen bg-[#0A1B33] flex flex-col items-center justify-center p-6 text-slate-100 relative overflow-hidden">
      
      {/* Background Gold Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-500/10 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-xl w-full text-center space-y-8 bg-[#0F284B]/90 backdrop-blur-md p-8 md:p-12 rounded-3xl border border-amber-500/20 shadow-[0_20px_50px_rgba(0,0,0,0.5)] relative z-10">
        
        {/* Brand Logo */}
        <div className="flex justify-center relative z-10">
          <Image
            src="/logo.png"
            alt="TradeSidekicks"
            width={340}
            height={220}
            priority
            className="h-auto w-auto max-w-[280px] md:max-w-[340px] drop-shadow-lg"
          />
        </div>

        {/* Status Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold uppercase tracking-widest shadow-inner">
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
          Under Construction
        </div>

        {/* High-Impact Motto & Description */}
        <div className="space-y-5">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight leading-tight text-white">
            Built for the people that <br />
            <span className="bg-gradient-to-r from-amber-200 via-amber-400 to-yellow-500 bg-clip-text text-transparent drop-shadow-[0_2px_15px_rgba(245,158,11,0.4)]">
              build everything else.
            </span>
          </h1>
          
          {/* Core Platform Description */}
          <p className="text-sm md:text-base text-slate-300 max-w-md mx-auto leading-relaxed pt-1 font-normal">
            TradeSidekicks is an automated front-desk and AI voice receptionist engineered for trade contractors. We capture missed calls, generate instant on-site estimates, and keep your job pipeline moving 24/7.
          </p>
        </div>

      </div>

      <footer className="mt-8 text-xs text-slate-500 font-medium relative z-10">
        &copy; {new Date().getFullYear()} TradeSidekicks. All rights reserved.
      </footer>
    </main>
  );
}