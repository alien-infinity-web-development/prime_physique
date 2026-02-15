import {
    Dumbbell,
    Flame,
    HeartPulse,
    Shield,
    Timer,
    Users,
    Zap,
  } from "lucide-react";
  
  export const site = {
    name: "Prime Physique",
    tagline: "Transform your body. Build discipline.",
    city: "Kuala Lumpur",
    phone: "+60 12-345 6789",
    whatsappLink:
      "https://wa.me/60123456789?text=Hi%20IronPulse!%20I%27d%20like%20to%20claim%20a%207-day%20trial.",
    address: "Level 3, Berjaya Mall, Bukit Bintang, Kuala Lumpur",
    hours: [
      { label: "Mon – Fri", value: "6:00 AM – 11:00 PM" },
      { label: "Sat", value: "8:00 AM – 10:00 PM" },
      { label: "Sun", value: "8:00 AM – 8:00 PM" },
    ],
  };
  
  export const stats = [
    { label: "Active members", value: "500+" },
    { label: "Certified trainers", value: "10+" },
    { label: "Classes weekly", value: "60+" },
    { label: "Open", value: "6AM – 11PM" },
  ];
  
  export const programs = [
    {
      title: "Strength & Conditioning",
      desc: "Build muscle, improve performance, and get stronger week by week.",
      icon: Dumbbell,
      bullets: ["Progressive overload", "Compound lifts", "Form coaching"],
    },
    {
      title: "HIIT & Fat Burn",
      desc: "High-intensity sessions designed to torch calories efficiently.",
      icon: Flame,
      bullets: ["Metabolic training", "Short intense sets", "Coach-led"],
    },
    {
      title: "Boxing & Conditioning",
      desc: "Technique + cardio. A fun way to boost stamina and confidence.",
      icon: Shield,
      bullets: ["Pad work", "Footwork drills", "Conditioning rounds"],
    },
    {
      title: "Yoga & Mobility",
      desc: "Move better, recover faster, and reduce tightness and injury risk.",
      icon: HeartPulse,
      bullets: ["Mobility flows", "Breathwork", "Recovery focus"],
    },
  ];
  
  export const pricing = [
    {
      name: "Starter",
      price: "RM 89",
      period: "/month",
      highlight: false,
      features: ["Gym access (off-peak)", "2 group classes / week", "Basic assessment"],
    },
    {
      name: "Pro",
      price: "RM 149",
      period: "/month",
      highlight: true,
      badge: "Most Popular",
      features: [
        "Full gym access",
        "Unlimited group classes",
        "Monthly progress check",
        "Nutrition starter guide",
      ],
    },
    {
      name: "Elite",
      price: "RM 299",
      period: "/month",
      highlight: false,
      features: [
        "Everything in Pro",
        "2 PT sessions / month",
        "Custom training plan",
        "Priority booking",
      ],
    },
  ];
  
  export const trainers = [
    {
      name: "Aina Rahman",
      role: "Strength Coach",
      tags: ["Hypertrophy", "Powerlifting", "Beginner-friendly"],
      bio: "Coaches with structure and precision. Big on form, consistency, and confidence",
    },
    {
      name: "Daniel Lim",
      role: "HIIT & Conditioning",
      tags: ["Fat loss", "Athletic conditioning", "Group energy"],
      bio: "High intensity, smart programming, and a vibe that makes you come back",
    },
    {
      name: "Sofia Menon",
      role: "Mobility & Recovery",
      tags: ["Mobility", "Yoga", "Injury prevention"],
      bio: "Helps you move better so you can train harder",
    },
  ];
  
  export const testimonials = [
    {
      name: "Haziq",
      title: "Lost 9kg in 10 weeks",
      quote:
        "The plan was simple, the coaching was strict (in a good way), and the progress was real.",
    },
    {
      name: "Mei Ling",
      title: "Finally consistent",
      quote:
        "The classes are fun, the coaches actually correct your form, and the place looks premium.",
    },
    {
      name: "Arun",
      title: "Stronger + no back pain",
      quote:
        "I came for muscle, stayed for mobility. My lifts improved and my body feels better daily.",
    },
  ];
  
  export const faqs = [
    {
      q: "Can beginners join?",
      a: "Yes. We scale workouts to your level and focus on technique first. You’ll improve safely.",
    },
    {
      q: "Do you offer a free trial?",
      a: "Yes, claim a 7-day trial. You’ll get an assessment and class access based on your plan.",
    },
    {
      q: "What should I bring?",
      a: "Comfortable workout clothes, a towel, and water. We have lockers and showers.",
    },
    {
      q: "Can I cancel anytime?",
      a: "Monthly plans can be cancelled before the next billing cycle. No hidden surprises.",
    },
  ];
  
  export const schedule = [
    { day: "Monday", slots: ["6:30 HIIT", "7:30 Strength", "8:30 Yoga", "7:30 Boxing (PM)"] },
    { day: "Tuesday", slots: ["6:30 Strength", "7:30 HIIT", "8:30 Mobility", "8:00 Boxing (PM)"] },
    { day: "Wednesday", slots: ["6:30 HIIT", "7:30 Strength", "8:30 Yoga", "7:30 Conditioning (PM)"] },
    { day: "Thursday", slots: ["6:30 Strength", "7:30 HIIT", "8:30 Mobility", "8:00 Boxing (PM)"] },
    { day: "Friday", slots: ["6:30 HIIT", "7:30 Strength", "8:30 Yoga", "7:00 Team Circuit (PM)"] },
    { day: "Saturday", slots: ["9:00 Strength", "10:00 HIIT", "11:00 Boxing"] },
    { day: "Sunday", slots: ["9:00 Mobility", "10:00 Yoga", "11:00 Recovery Flow"] },
  ];
  
  export const perks = [
    { icon: Zap, title: "High-energy coaching", desc: "Workouts that push you—without breaking you." },
    { icon: Users, title: "Community first", desc: "Train with people who keep you consistent." },
    { icon: Timer, title: "Time-efficient plans", desc: "Progress without living inside the gym." },
  ];  