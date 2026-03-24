import SequenceCanvas from '@/components/SequenceCanvas';
import PortfolioContent from '@/components/PortfolioContent';
import Navbar from '@/components/Navbar';

export default function Home() {
  return (
    <main className="relative selection:bg-[#00FFC6] selection:text-black min-h-screen">
      
      {/* 
        The background canvas is fixed and fills the screen, animating based on scroll 
        Its inner component ensures it's z-0
      */}
      <div className="fixed inset-0 z-0 pointer-events-none bg-[#050505]">
        <SequenceCanvas />
      </div>
      
      {/* 
        A dimming overlay to ensure text is readable but car is highly visible
      */}
      <div className="fixed inset-0 bg-[#050505]/40 z-10 pointer-events-none" />

      {/* Navbar sits on top of everything */}
      <div className="relative z-50">
        <Navbar />
      </div>

      {/* 
        Scrollable Content (z-20) 
        This will define the total document height.
      */}
      <div className="relative z-20 w-full flex flex-col pt-32">
        <PortfolioContent />
      </div>
    </main>
  );
}
