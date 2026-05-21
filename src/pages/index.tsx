import React from 'react';
import Head from 'next/head';
import { Header } from '../components/Header';
import { Hero } from '../components/Hero';
import { Ticker } from '../components/Ticker';
import { HowItWorks } from '../components/HowItWorks';
import { WarRoomPreview } from '../components/WarRoomPreview';
import { LegendNFT } from '../components/LegendNFT';
import { Leaderboard } from '../components/Leaderboard';
import { NationSelector } from '../components/NationSelector';
import { Footer } from '../components/Footer';
import { VerticalCTA } from '../components/VerticalCTA';

export default function HomePage() {
  return (
    <>
      <Head>
        <title>UltraWhistle - Play Your Way</title>
      </Head>
      <div className="min-h-screen bg-uw-dark font-sans selection:bg-uw-cyan selection:text-uw-dark relative">
        <div className="noise-overlay"></div>
        <Header />
        <VerticalCTA />
        
        <main>
          <Hero />
          <Ticker />
          <HowItWorks />
          <WarRoomPreview />
          <LegendNFT />
          <Leaderboard />
          <NationSelector />
        </main>

        <Footer />
      </div>
    </>
  );
}
