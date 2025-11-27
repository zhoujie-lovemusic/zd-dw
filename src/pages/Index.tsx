import { useState } from "react";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import CaseCategories from "@/components/CaseCategories";
import CaseGrid from "@/components/CaseGrid";
import Footer from "@/components/Footer";

const Index = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-20">
        <HeroSection />
        
        <div className="flex flex-col lg:flex-row">
          <aside className="lg:w-80 flex-shrink-0">
            <CaseCategories onCategoryChange={setSelectedCategory} />
          </aside>
          
          <CaseGrid selectedCategory={selectedCategory} />
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Index;
