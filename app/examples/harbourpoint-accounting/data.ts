// Content for the HarbourPoint Accounting sample site. HarbourPoint is a made-up business, and its team are made-up people.
// Photos live in public/images/examples/harbourpoint. Replace a file with one of the same name to swap a photo.

import type { LineIconName } from "@/components/examples/LineIcon";

export const BASE = "/examples/harbourpoint-accounting";
export const IMG = "/images/examples/harbourpoint";
export const SKY = "#EEF5FC";

export const NAV: [string, string][] = [
  ["", "Home"],
  ["/services", "Services"],
  ["/resources", "Resources"],
  ["/about", "About"],
  ["/team", "Team"],
  ["/contact", "Contact"],
];

export const CONTACT = {
  phone: "07 000 0000",
  email: "hello@harbourpoint.example",
  address: ["12 Wharf Street", "Tauranga"],
  hours: "Mon to Fri, 8:30am to 5pm",
};

export const services: { name: string; icon: LineIconName; text: string }[] = [
  { name: "Accounting & Bookkeeping", icon: "calculator", text: "Accurate, up-to-date financials so you can focus on your business." },
  { name: "Tax Compliance & Planning", icon: "doc", text: "Meet your obligations and make the most of available opportunities." },
  { name: "Business Advice & Growth", icon: "chart", text: "Practical support, from planning to performance and profitability." },
  { name: "Payroll & People", icon: "people", text: "Hassle-free payroll, KiwiSaver and employee support." },
  { name: "Xero & Cloud Accounting", icon: "cloud", text: "Set-up, training and ongoing support so your books run themselves." },
  { name: "GST, FBT & Other Returns", icon: "coins", text: "Get it right and avoid costly surprises." },
];

export type Topic = "Tax Tips" | "Business Planning" | "Xero" | "Guides";

export const articles: { title: string; topic: Topic; text: string; img: string }[] = [
  { title: "Tax Planning for Small Business", topic: "Tax Tips", text: "Practical ways to manage your tax and improve cashflow.", img: `${IMG}/coins.webp` },
  { title: "5 Steps to a Stronger Business", topic: "Business Planning", text: "A checklist to help you plan, manage and grow.", img: `${IMG}/checklist.webp` },
  { title: "Getting Started with Xero", topic: "Xero", text: "A simple guide to setting up and getting the most from Xero.", img: `${IMG}/calculator.webp` },
  { title: "Your First Year in Business", topic: "Guides", text: "Provisional tax, GST and the dates that catch people out.", img: `${IMG}/lighthouse.webp` },
  { title: "Should You Register for GST?", topic: "Tax Tips", text: "When you have to, when you might want to, and what changes.", img: `${IMG}/marina.webp` },
  { title: "Planning for a Quiet Season", topic: "Business Planning", text: "Simple cashflow forecasting for seasonal businesses.", img: `${IMG}/jetty.webp` },
];

export const team: { name: string; role: string; text: string; img: string }[] = [
  { name: "Sarah Mitchell", role: "Director / Chartered Accountant", text: "With over 20 years' experience, Sarah loves helping local businesses grow.", img: `${IMG}/sarah.webp` },
  { name: "James Carter", role: "Senior Accountant", text: "A practical, solutions-focused accountant with a passion for small business.", img: `${IMG}/james.webp` },
  { name: "Mia Thompson", role: "Client Support", text: "The friendly first point of contact, keeping everything running smoothly.", img: `${IMG}/mia.webp` },
];
