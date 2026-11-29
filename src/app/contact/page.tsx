import type { Metadata } from "next";
import { ContactSection } from "@/components/ContactSection";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Prakash Subedi regarding public health, research, health advocacy, technology, and community initiatives.",
};

export default function ContactPage() {
  return <ContactSection />;
}
