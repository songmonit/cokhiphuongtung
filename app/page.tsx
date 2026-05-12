import Activities from "@components/home/Activities";
import BlogSection from "@components/home/BlogSection";
import ContactForm from "@components/home/ContactForm";
import FAQ from "@components/home/FAQ";
import Hero from "@components/home/Hero";
import IntroFeatures from "@components/home/IntroFeatures";
import Pricing from "@components/home/Pricing";
import ProcessSteps from "@components/home/ProcessSteps";
import Roadmap from "@components/home/Roadmap";
import StatsBar from "@components/home/StatsBar";
import Testimonial from "@components/home/Testimonial";
import { find } from "@config/lib/api";

export default async function Home() {
  const Collections = await find("Collections");
  const Posts = await find("Posts");
  return (
    <main className="min-h-screen bg-white">
      <Hero />
      <IntroFeatures />
      <StatsBar />
      <ProcessSteps />
      <Pricing />
      <Testimonial />
      <Roadmap />
      <Activities Collections={Collections} />
      <FAQ />
      <ContactForm />
      <BlogSection Data={Posts} />
    </main>
  );
}
