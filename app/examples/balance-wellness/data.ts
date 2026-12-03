// Content for the Balance Health & Wellness sample site. Balance is a made-up business.
// Photos live in public/images/examples/balance. Replace a file with one of the same name to swap a photo.

import type { LineIconName } from "@/components/examples/LineIcon";

export const BASE = "/examples/balance-wellness";
export const IMG = "/images/examples/balance";
export const CREAM = "#F5F2EA";

export const NAV: [string, string][] = [
  ["", "Home"],
  ["/services", "Services"],
  ["/classes", "Classes"],
  ["/about", "About"],
  ["/resources", "Resources"],
  ["/contact", "Contact"],
];

export const CONTACT = {
  phone: "07 000 0000",
  email: "hello@balance.example",
  address: ["123 Willow Street", "Tauranga"],
  hours: ["Mon to Fri, 8am to 6pm", "Sat, 9am to 12pm"],
};

export const services: { name: string; icon: LineIconName; img: string; text: string; detail: string }[] = [
  { name: "Yoga & Movement", icon: "lotus", img: `${IMG}/yoga.webp`, text: "Build strength, flexibility and balance.", detail: "Small classes and one-to-one sessions for every body and every level, from first-timers to regulars." },
  { name: "Massage Therapy", icon: "user", img: `${IMG}/massage.webp`, text: "Relax, recover and ease tension.", detail: "Relaxation, deep tissue and pregnancy massage with qualified therapists. 30, 60 or 90 minutes." },
  { name: "Nutrition Support", icon: "leaf", img: `${IMG}/nutrition.webp`, text: "Practical guidance for healthy, lasting habits.", detail: "Realistic food plans that fit your life, your budget and your whānau, with follow-up check-ins." },
  { name: "Mindfulness & Wellbeing", icon: "sprout", img: `${IMG}/mindfulness.webp`, text: "Simple tools to reduce stress and feel more settled.", detail: "Breathing, meditation and rest practices you can use at home, at work and at 3am." },
];

export type ClassType = "Yoga" | "Pilates" | "Mindfulness" | "Wellbeing";

export const classes: { name: string; type: ClassType; when: string; length: string; img: string }[] = [
  { name: "Morning Yoga", type: "Yoga", when: "Mon & Wed, 7:00am", length: "60 minutes", img: `${IMG}/morning-yoga.webp` },
  { name: "Pilates Flow", type: "Pilates", when: "Tue, 5:30pm", length: "45 minutes", img: `${IMG}/pilates.webp` },
  { name: "Mindfulness Moments", type: "Mindfulness", when: "Thu, 6:00pm", length: "30 minutes", img: `${IMG}/mindfulness-moments.webp` },
  { name: "Gentle Stretch", type: "Wellbeing", when: "Sat, 9:00am", length: "60 minutes", img: `${IMG}/beginners-yoga.webp` },
  { name: "Sunset Yin", type: "Yoga", when: "Fri, 6:00pm", length: "75 minutes", img: `${IMG}/classes-hero.webp` },
  { name: "Breathe & Reset", type: "Mindfulness", when: "Sun, 8:00am", length: "30 minutes", img: `${IMG}/mindfulness.webp` },
];

export const resources: { tag: string; title: string; text: string; img: string }[] = [
  { tag: "Nutrition", title: "Simple, Nourishing Meals", text: "Easy, healthy recipes to fuel your day.", img: `${IMG}/meals.webp` },
  { tag: "Wellbeing", title: "Managing Stress Naturally", text: "Practical tools to feel calmer and more focused.", img: `${IMG}/stress.webp` },
  { tag: "Movement", title: "A Beginner's Guide to Yoga", text: "What to expect, what to bring and how to get started.", img: `${IMG}/beginners-yoga.webp` },
];
