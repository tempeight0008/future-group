/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import testimonialImageOne from "../assets/testimonial-imgaes/1000125912.jpg";
import testimonialImageTwo from "../assets/testimonial-imgaes/1000126173.jpg";
import testimonialImageThree from "../assets/testimonial-imgaes/20240213_191035.jpg";
import testimonialImageFour from "../assets/testimonial-imgaes/20240531_052620.jpg";
import testimonialImageFive from "../assets/testimonial-imgaes/IMG-20200916-WA0013.jpg";
import testimonialImageSix from "../assets/testimonial-imgaes/WhatsApp Image 2024-07-02 at 06.12.12 (1).jpeg";

export type Category = "CREATIVE & STREAMER" | "FABRICATION & EVENTS" | "3D SIGNBOARDS" | "INTERIOR & EXTERIOR" | "DIGITAL & PRINTING";

export interface Project {
  id: string;
  title: string;
  category: Category;
  client: string;
  imageUrl: string;
  description: string;
  createdAt: string;
  gallery?: string[];
}

export interface Client {
  name: string;
  tagline: string;
  accentColor: "blue" | "orange" | "cyan";
}

export const INITIAL_CLIENTS: Client[] = [
  { name: "Govt. Of Punjab", tagline: "Public sector signage and fabrication", accentColor: "blue" },
  { name: "Lahore Chamber of Commerce", tagline: "Professional branding and interior design", accentColor: "orange" },
  { name: "Pakistan Auto Mobiles", tagline: "Large-scale streamer campaigns", accentColor: "cyan" },
  { name: "Tourism Department Gilgit- Baltistan", tagline: "Event management and exterior design", accentColor: "blue" },
  { name: "Pak Suzuki", tagline: "3D LED signboards and dealership branding", accentColor: "orange" },
];

export const INITIAL_PROJECTS: Project[] = [
  {
    id: "proj-1",
    title: "Royal Residencia Entrance Signage",
    category: "3D SIGNBOARDS",
    client: "Royal Residencia",
    imageUrl: testimonialImageOne,
    description: "Custom illuminated signage installed for a prominent entrance, designed for clear visibility and a professional finish.",
    createdAt: "2026-03-12",
    gallery: [
      testimonialImageOne,
      testimonialImageTwo,
      testimonialImageThree,
      testimonialImageFour
    ]
  },
  {
    id: "proj-2",
    title: "Pioneer Group Fabrication Display",
    category: "FABRICATION & EVENTS",
    client: "Pioneer Group",
    imageUrl: testimonialImageTwo,
    description: "Fabricated display work with a durable finish and structured installation for a commercial setting.",
    createdAt: "2026-04-01",
    gallery: [
      testimonialImageTwo,
      testimonialImageThree,
      testimonialImageFour,
      testimonialImageFive
    ]
  },
  {
    id: "proj-3",
    title: "Capital Smart City Wayfinding Signage",
    category: "DIGITAL & PRINTING",
    client: "Capital Smart City",
    imageUrl: testimonialImageThree,
    description: "A coordinated signage solution created for a public-facing environment with clear visual communication in mind.",
    createdAt: "2026-04-18",
    gallery: [
      testimonialImageThree,
      testimonialImageFour,
      testimonialImageFive,
      testimonialImageSix
    ]
  },
  {
    id: "proj-4",
    title: "Stars Academy Lightbox Installation",
    category: "3D SIGNBOARDS",
    client: "Stars Academy",
    imageUrl: testimonialImageFour,
    description: "Acrylic lightbox work designed for a clean presentation and reliable internal display use.",
    createdAt: "2026-05-02",
    gallery: [
      testimonialImageFour,
      testimonialImageFive,
      testimonialImageSix,
      testimonialImageOne
    ]
  },
  {
    id: "proj-5",
    title: "Elahi Estate Exterior Branding",
    category: "FABRICATION & EVENTS",
    client: "Elahi Estate",
    imageUrl: testimonialImageFive,
    description: "External branding work completed with durable materials and a practical finish suited to a corporate setting.",
    createdAt: "2026-05-20",
    gallery: [
      testimonialImageFive,
      testimonialImageSix,
      testimonialImageOne,
      testimonialImageTwo
    ]
  },
  {
    id: "proj-6",
    title: "Energy Sign LED Canopy Installation",
    category: "3D SIGNBOARDS",
    client: "Energy Sign",
    imageUrl: testimonialImageSix,
    description: "Illuminated canopy signage designed for visibility, durability, and a clean professional presentation.",
    createdAt: "2026-06-01",
    gallery: [
      testimonialImageSix,
      testimonialImageOne,
      testimonialImageTwo,
      testimonialImageThree
    ]
  }
];
