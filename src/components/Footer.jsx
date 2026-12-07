import { ShieldCheck } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="py-10 bg-zinc-950 text-zinc-500 text-xs">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-zinc-300 font-bold tracking-wider">
          <ShieldCheck className="w-4 h-4 text-amber-500" />
          <span>APEX DETAILING STUDIO</span>
        </div>
        <p>© {new Date().getFullYear()} Apex Auto Detailing & Ceramic Studio. All rights reserved.</p>
      </div>
    </footer>
  );
}