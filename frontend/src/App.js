import StorefrontPreview from "./components/marketing/StorefrontPreview";
import { AnalyticsSection } from "./components/marketing/AnalyticsSection";
import React from "react";
import "@/App.css";
import { LanguageProvider } from "./context/LanguageContext";
import { Toaster } from "./components/ui/sonner";
import Header from "./components/marketing/Header";
import Hero from "./components/marketing/Hero";
import HowItWorks from "./components/marketing/HowItWorks";
import Features from "./components/marketing/Features";
import UseCases from "./components/marketing/UseCases";
import Pricing from "./components/marketing/Pricing";
import Trust from "./components/marketing/Trust";
import FAQ from "./components/marketing/FAQ";
import Contact from "./components/marketing/Contact";
import Footer from "./components/marketing/Footer";

function App() {
  return (
    <LanguageProvider>
      <div className="App" data-testid="app-container">
        <Header />
        <main>
          <Hero />
          <HowItWorks />
          <Features />
          <AnalyticsSection />
          <UseCases />

          {/* NEW SECTION */}
          <StorefrontPreview />

          <Pricing />
          <Trust />
          <FAQ />
          <Contact />
        </main>
        <Footer />
        <Toaster position="top-right" />
      </div>
    </LanguageProvider>
  );
}

export default App;