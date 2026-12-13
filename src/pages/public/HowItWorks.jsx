/**
 * Renders a public-facing Shareat page and links it into the public navigation.
 */
import { CheckCircle2, ClipboardList, HandHeart, Truck } from "lucide-react";
import { Link } from "react-router-dom";
import PageHero from "../../components/common/PageHero";

const steps = [
  {
    icon: ClipboardList,
    n: "01",
    title: "Prepare your items",
    text: "Choose clean, safe, usable clothing or household items. Add a short description and quantity so an organization can understand what you are offering.",
  },
  {
    icon: HandHeart,
    n: "02",
    title: "Choose an organization",
    text: "Explore organization profiles and find one whose work and item needs fit your donation. Verification details should be visible when the live directory is connected.",
  },
  {
    icon: Truck,
    n: "03",
    title: "Coordinate the handoff",
    text: "Submit a donation request and agree on collection arrangements with the organization. Keep communication clear if your plans change.",
  },
  {
    icon: CheckCircle2,
    n: "04",
    title: "Follow the donation",
    text: "The intended experience includes status updates from request through collection and distribution, so donors can follow progress.",
  },
];
export default function HowItWorks() {
  return (
    <main>
      <PageHero
        eyebrow="How it works"
        title="From a thoughtful clear-out to a meaningful handoff."
        description="Shareat is designed to help donors and community organizations coordinate donations of usable clothes and household items."
      />
      <section className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
        {steps.map(({ icon: Icon, n, title, text }) => (
          <article
            key={n}
            className="relative grid gap-4 border-l-2 border-green-100 pb-10 pl-7 last:border-transparent last:pb-0 sm:grid-cols-[70px_1fr] sm:gap-6 sm:pl-8"
          >
            <span className="absolute -left-[11px] top-0 h-5 w-5 rounded-full border-4 border-white bg-green-700" />
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-green-800">
              <Icon size={22} />
            </div>
            <div>
              <p className="text-xs font-bold tracking-[.16em] text-green-800">
                STEP {n}
              </p>
              <h2 className="mt-1 text-xl font-bold text-gray-900">{title}</h2>
              <p className="mt-2 max-w-2xl leading-7 text-gray-600">{text}</p>
            </div>
          </article>
        ))}
      </section>
      <section className="bg-gray-50 px-5 py-12 text-center sm:px-8">
        <h2 className="text-2xl font-bold text-gray-900">
          Every donation starts with a useful item.
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-gray-600">
          Donation submission, pickup coordination, and status tracking will be
          enabled as the platform's live services are implemented.
        </p>
        <Link
          to="/explore-ngos"
          className="mt-5 inline-flex items-center rounded-lg bg-green-800 px-5 py-3 text-sm font-semibold text-white hover:bg-green-900"
        >
          Explore demo profiles
        </Link>
      </section>
    </main>
  );
}
