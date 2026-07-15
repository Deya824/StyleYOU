import { FAQSection } from "@/components/pages/home/FAQSection";
import { FeaturesSection } from "@/components/pages/home/FeaturesSection";
import HeroSection from "@/components/pages/home/HeroSection";
import { LookbookSection } from "@/components/pages/home/LookbookSection";
import { NewsletterSection } from "@/components/pages/home/NewsletterSection";
import { FeaturedProductsSection } from "@/components/pages/home/ProductsSection";
import { ServiceSection } from "@/components/pages/home/ServiceSection";
import { StatisticsSection } from "@/components/pages/home/StatisticsSection";
import { SubscribeSection } from "@/components/pages/home/SubscribeSection";
import { TestimonialSection } from "@/components/pages/home/TestimonialSection";

export default function Home() {
  return (
    <div>
      <HeroSection />

      
       <FeaturesSection/>
      <FeaturedProductsSection />
      <LookbookSection/>
     <FAQSection/>
      
      <StatisticsSection/>
      <TestimonialSection />
      <NewsletterSection/>
      
    </div>
  );
}
