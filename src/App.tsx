import { SpotProvider } from "./context/SpotContext";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Problem from "./components/Problem";
import HowItWorks from "./components/HowItWorks";
import WhoItsFor from "./components/WhoItsFor";
import Features from "./components/Features";
import AccessModel from "./components/AccessModel";
import SocialProof from "./components/SocialProof";
import Comparison from "./components/Comparison";
import Pricing from "./components/Pricing";
import FAQ from "./components/FAQ";
import FinalCTA from "./components/FinalCTA";
import ApplyForm from "./components/ApplyForm";
import Footer from "./components/Footer";

export default function App() {
  return (
    <SpotProvider>
      <Nav />
      <main>
        <Hero />
        <Problem />
        <HowItWorks />
        <WhoItsFor />
        <Features />
        <AccessModel />
        <SocialProof />
        <Comparison />
        <Pricing />
        <FAQ />
        <FinalCTA />
        <ApplyForm />
      </main>
      <Footer />
    </SpotProvider>
  );
}
