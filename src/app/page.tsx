import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Programs from "@/components/Programs";
import Trainers from "@/components/Trainers";
import Testimonials from "@/components/Testimonials";
import Pricing from "@/components/Pricing";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";

export default function HomePage() {
  return (
    <>
      <section id="home"><Hero /></section>
      <section id="stats"><Stats /></section>
      <section id="programs"><Programs /></section>
      <section id="trainers"><Trainers /></section>
      <section id="testimonials"><Testimonials /></section>
      <section id="pricing"><Pricing /></section>
      <section id="faq"><FAQ /></section>
      <section id="contact"><FinalCTA /></section>
    </>
  );
}