/**
 * Renders a public-facing Shareat page and links it into the public navigation.
 */
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  Building2,
  CircleHelp,
  HandHeart,
  Mail,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";

const helpLinks = [
  {
    icon: HandHeart,
    title: "I want to donate",
    text: "See what kinds of items can be shared and how a handoff is meant to work.",
    link: "/how-it-works",
    label: "How it works",
  },
  {
    icon: Building2,
    title: "I represent an organization",
    text: "Explore the partner preview or read about the organization registration flow.",
    link: "/partner-registration",
    label: "Partner with Shareat",
  },
  {
    icon: BookOpen,
    title: "I’m exploring Shareat",
    text: "Learn about the donation and reuse mission behind this project.",
    link: "/about",
    label: "About Shareat",
  },
];

const faqs = [
  {
    question: "Can I send a message from this page?",
    answer:
      "Not in this local demo. There is no support inbox or message delivery service connected, so this page does not collect or send messages.",
  },
  {
    question: "Are the organization profiles real?",
    answer:
      "No. Organization records in this preview are fictional examples. Their sample review statuses do not represent real-world verification.",
  },
  {
    question: "Where can I learn about donating items?",
    answer:
      "The How It Works page explains the intended donation journey. Dashboard records are stored only in this browser and should not include real addresses or personal details.",
  },
];

export default function Contact() {
  return (
    <main>
      <section className="relative overflow-hidden bg-[#f2faf3]">
        <div className="pointer-events-none absolute -right-32 -top-48 h-[34rem] w-[34rem] rounded-full bg-green-200/50 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[.9fr_1.1fr] lg:px-10 lg:py-20">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-green-200 bg-white px-3 py-1.5 text-xs font-semibold text-green-900"><MessageCircle size={14}/> Contact Shareat</span>
            <h1 className="mt-5 max-w-2xl text-4xl font-bold leading-tight tracking-tight text-gray-950 sm:text-5xl">A clearer path to the right place.</h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-gray-600 sm:text-lg">Find answers about donating, partnering with Shareat, and exploring the project.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/how-it-works" className="inline-flex items-center gap-2 rounded-lg bg-green-800 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-900">How it works <ArrowRight size={16}/></Link>
              <Link to="/explore-ngos" className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-5 py-3 text-sm font-semibold text-gray-800 hover:border-green-300 hover:bg-green-50">Explore organizations</Link>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-2xl overflow-hidden rounded-[1.75rem] border border-green-100 bg-white p-2 shadow-xl shadow-green-950/10">
            <img src="/images/shareat-community.svg" alt="Illustration of two people carefully handing over a donation box" className="block h-auto w-full rounded-[1.3rem]" width="700" height="520" />
            <div className="absolute bottom-5 left-5 right-5 flex items-center gap-3 rounded-xl border border-white/70 bg-white/95 p-3 shadow-lg sm:bottom-7 sm:left-7 sm:right-auto sm:max-w-sm sm:p-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-green-50 text-green-800"><HandHeart size={20}/></span>
              <div><p className="text-sm font-semibold text-gray-900">Give useful things another life</p><p className="mt-0.5 text-xs text-gray-500">Donation and reuse, with care.</p></div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16 lg:px-10">
        <div className="max-w-2xl"><p className="text-xs font-bold uppercase tracking-[.18em] text-green-800">How can we help?</p><h2 className="mt-2 text-3xl font-bold tracking-tight text-gray-900">Choose the next step that fits</h2><p className="mt-3 leading-7 text-gray-600">These links take you to the relevant information in the Shareat preview.</p></div>
        <div className="mt-7 grid gap-4 md:grid-cols-3">
          {helpLinks.map(({ icon: Icon, title, text, link, label }) => <article key={title} className="group flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-5 transition hover:-translate-y-0.5 hover:border-green-200 hover:shadow-md sm:p-6"><span className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-50 text-green-800"><Icon size={21}/></span><h3 className="mt-4 text-lg font-semibold text-gray-900">{title}</h3><p className="mt-2 flex-1 text-sm leading-6 text-gray-600">{text}</p><Link to={link} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-green-800 group-hover:text-green-950">{label}<ArrowRight size={15}/></Link></article>)}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-14 sm:px-8 sm:pb-16 lg:px-10">
        <div className="grid gap-5 lg:grid-cols-[.8fr_1.2fr]">
          <aside className="rounded-2xl border border-amber-200 bg-amber-50 p-5 sm:p-6">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-amber-800"><Mail size={20}/></span>
            <h2 className="mt-4 text-lg font-semibold text-gray-900">Contact details aren’t connected yet</h2>
            <p className="mt-2 text-sm leading-6 text-gray-700">This preview has no support email, contact form delivery, or inbox. We’ll add a real contact channel before a live service launches.</p>
            <p className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-amber-950"><ShieldCheck size={15}/> No message is sent or stored from this page.</p>
          </aside>
          <section className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6">
            <div className="flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-50 text-green-800"><CircleHelp size={20}/></span><div><p className="text-xs font-bold uppercase tracking-wider text-green-800">Quick answers</p><h2 className="text-lg font-semibold text-gray-900">Before you get started</h2></div></div>
            <div className="mt-4 divide-y divide-gray-100">{faqs.map((faq) => <details key={faq.question} className="group py-4 first:pt-1 last:pb-0"><summary className="cursor-pointer list-none pr-6 text-sm font-semibold text-gray-900 marker:hidden focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-700">{faq.question}<span aria-hidden="true" className="float-right text-green-800 transition group-open:rotate-45">+</span></summary><p className="mt-2 max-w-2xl text-sm leading-6 text-gray-600">{faq.answer}</p></details>)}</div>
          </section>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-5 rounded-3xl bg-green-900 px-6 py-8 text-white sm:flex-row sm:items-center sm:justify-between sm:px-9 sm:py-10">
          <div><p className="text-sm font-semibold text-green-200">A simple place to begin</p><h2 className="mt-1 text-2xl font-bold">Explore the Shareat preview</h2><p className="mt-2 text-sm leading-6 text-green-100">Sample profiles and dashboard changes stay in your browser.</p></div>
          <Link to="/explore-ngos" className="inline-flex w-fit items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-green-900 hover:bg-green-50">Explore profiles <ArrowRight size={16}/></Link>
        </div>
      </section>
    </main>
  );
}
