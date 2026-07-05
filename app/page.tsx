import HeroTitle from "@/components/HeroTitle";
import CipherGame from "@/components/CipherGame";
import HowItWorks from "@/components/HowItWorks";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <HeroTitle />
      <CipherGame />
      <HowItWorks />
      <Footer />
    </main>
  );
}
