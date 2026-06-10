import { NavBar } from "./components/NavBar";
import { HeroSection } from "./components/HeroSection";
import { ServicesSection } from "./components/ServicesSection";
import { EducationSection } from "./components/EducationSection";
import { ReviewsSection } from "./components/ReviewsSection";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div
      className="min-h-screen"
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >
      <NavBar />
      <HeroSection />
      <ServicesSection />
      <EducationSection />
      <ReviewsSection />
      <Footer />
    </div>
  );
}
