import React from 'react';
import { GlassBackdrop } from '../common/GlassBackdrop';
import { Footer } from './Footer';
import { Navbar } from './Navbar';

export function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-screen flex flex-col glass-canvas text-[#0F2747]">
      <GlassBackdrop />
      <div className="relative z-10 flex-1 flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </div>
    </div>
  );
}
