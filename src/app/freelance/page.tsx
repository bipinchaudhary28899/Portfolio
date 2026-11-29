import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { FreelanceBanner } from "@/components/sections/FreelanceBanner";
import { FreelanceServices } from "@/components/sections/FreelanceServices";
import { Contact } from "@/components/sections/Contact";

export const metadata: Metadata = {
  title: "Freelance Services | Bipin Chaudhary",
  description:
    "Hire Bipin Chaudhary for freelance full-stack work - websites, web apps and backend systems designed, built and deployed end to end.",
};

export default function FreelancePage() {
  return (
    <main className="min-h-screen" style={{ background: "var(--bg)" }}>
      <div className="pt-24 px-6 sm:px-12 lg:px-20 max-w-5xl mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm transition-colors hover:text-[var(--accent)]"
          style={{ color: "var(--muted)" }}
        >
          <ArrowLeft size={14} /> Back to portfolio
        </Link>
      </div>
      <FreelanceBanner />
      <FreelanceServices />
      {/* Contact lives on this page too so the "Order Package" buttons can
          pre-fill the form and scroll to it without leaving the page. */}
      <Contact />
    </main>
  );
}
