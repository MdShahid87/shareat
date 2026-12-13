/**
 * Renders a public-facing Shareat page and links it into the public navigation.
 */
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Boxes,
  Building2,
  CheckCircle2,
  ChevronRight,
  HeartHandshake,
  Leaf,
  MapPin,
  ShieldCheck,
  Shirt,
  Sofa,
  Sparkles,
  Truck,
} from "lucide-react";
import Button from "../../components/common/Button";
import { getApprovedNGOs } from "../../services/ngoService";

const categories = [
  {
    title: "Clothing",
    text: "Gently used clothing for people of every age.",
    icon: Shirt,
    color: "bg-rose-50 text-rose-700",
  },
  {
    title: "Household items",
    text: "Useful home essentials ready for another chapter.",
    icon: Sofa,
    color: "bg-amber-50 text-amber-700",
  },
  {
    title: "Books & learning",
    text: "Books and supplies that can support learning.",
    icon: Boxes,
    color: "bg-blue-50 text-blue-700",
  },
  {
    title: "Everyday essentials",
    text: "Practical items that help make daily life easier.",
    icon: Sparkles,
    color: "bg-green-50 text-green-800",
  },
];
const steps = [
  {
    n: "01",
    title: "Choose what to share",
    text: "Gather clean, usable clothes and household items you no longer need.",
    icon: Shirt,
  },
  {
    n: "02",
    title: "Find an organization",
    text: "Explore community organizations and choose who you would like to support.",
    icon: HeartHandshake,
  },
  {
    n: "03",
    title: "Arrange the handoff",
    text: "Share donation details and coordinate collection directly through the platform.",
    icon: Truck,
  },
];
const why = [
  "A focused way to give useful items a second life",
  "Organization profiles designed to help donors make informed choices",
  "A clear donation journey from request to handoff",
  "A community built around reuse, dignity, and care",
];

export default function Home() {
  const [featuredNgos, setFeaturedNgos] = useState([]);
  useEffect(() => {
    let active = true;
    getApprovedNGOs().then((rows) => {
      if (active) setFeaturedNgos(rows.slice(0, 3));
    }).catch(() => {
      if (active) setFeaturedNgos([]);
    });
    return () => { active = false; };
  }, []);
  return (
    <main>
      <section className="relative overflow-hidden bg-[#f4faf5]">
        <div className="absolute -right-36 -top-48 h-[34rem] w-[34rem] rounded-full bg-green-100/70 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[1.02fr_.98fr] lg:px-10 lg:py-24">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-green-200 bg-white/80 px-3.5 py-2 text-xs font-semibold text-green-900">
              <Leaf size={15} /> A more thoughtful way to pass things on
            </span>
            <h1 className="mt-6 max-w-2xl text-4xl font-bold leading-[1.1] tracking-tight text-gray-950 sm:text-5xl lg:text-[3.65rem]">
              Good things deserve{" "}
              <span className="text-green-800">another life.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-gray-600 sm:text-lg sm:leading-8">
              Share clothes and household essentials you no longer need with
              community organizations supporting people who can use them.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button
                as={Link}
                to="/register"
                size="lg"
                className="no-underline"
              >
                Start a donation <ArrowRight size={17} />
              </Button>
              <Link
                to="/explore-ngos"
                className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-5 py-3 text-sm font-semibold text-gray-800 transition hover:border-green-300 hover:bg-green-50"
              >
                Explore organizations <ArrowUpRight size={16} />
              </Link>
            </div>
            <div className="mt-8 flex items-center gap-2 text-sm text-gray-500">
              <CheckCircle2 size={17} className="text-green-700" />A community
              for donation and reuse
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -left-5 -top-5 h-28 w-28 rounded-full bg-green-200/60 blur-2xl" />
            <img
              src="/images/shareat-hero.svg"
              alt="Volunteers sharing donations with their community"
              width="760"
              height="620"
              fetchPriority="high"
              className="relative h-[330px] w-full rounded-[1.75rem] object-cover shadow-xl sm:h-[420px]"
            />
            <div className="absolute -bottom-5 left-4 right-4 rounded-2xl border border-gray-100 bg-white p-4 shadow-lg sm:bottom-6 sm:-left-8 sm:right-auto sm:max-w-[275px] sm:p-5">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-50 text-green-800">
                  <HeartHandshake size={22} />
                </span>
                <div>
                  <p className="text-sm font-bold text-gray-900">
                    Pass it on with care
                  </p>
                  <p className="mt-0.5 text-xs leading-5 text-gray-500">
                    Useful items, thoughtfully matched.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.18em] text-green-800">
              What you can share
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-gray-900">
              Make room for what matters
            </h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-gray-600">
            Choose clean, safe, usable items that may be helpful to another
            person or family.
          </p>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map(({ title, text, icon: Icon, color }) => (
            <article
              key={title}
              className="rounded-2xl border border-gray-200 bg-white p-5 transition hover:-translate-y-0.5 hover:border-green-200 hover:shadow-md"
            >
              <span
                className={`flex h-11 w-11 items-center justify-center rounded-xl ${color}`}
              >
                <Icon size={22} />
              </span>
              <h3 className="mt-4 font-semibold text-gray-900">{title}</h3>
              <p className="mt-1.5 text-sm leading-6 text-gray-600">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-gray-50">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[.8fr_1.2fr] lg:items-center lg:px-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.18em] text-green-800">
              How it works
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-gray-900">
              A simple path from your home to a new home
            </h2>
            <p className="mt-4 max-w-md leading-7 text-gray-600">
              Shareat is designed to make giving usable items feel clear and
              considered, at every step.
            </p>
            <Link
              to="/how-it-works"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-green-800 hover:text-green-950"
            >
              See how it works <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {steps.map(({ n, title, text, icon: Icon }) => (
              <article
                key={n}
                className="rounded-2xl border border-gray-200 bg-white p-5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold tracking-widest text-green-800">
                    {n}
                  </span>
                  <Icon size={19} className="text-green-700" />
                </div>
                <h3 className="mt-5 font-semibold text-gray-900">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-gray-600">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
        <div className="grid gap-8 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
          <div className="relative min-h-[310px] overflow-hidden rounded-3xl bg-green-100 sm:min-h-[390px]">
            <img
              src="/images/shareat-community.svg"
              alt="Community volunteers working together"
              width="700"
              height="520"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-950/65 via-gray-950/10 to-transparent" />
            <p className="absolute bottom-5 left-5 text-sm font-medium text-white">
              Stronger communities start with sharing.
            </p>
          </div>
          <div className="lg:pl-5">
            <p className="text-xs font-bold uppercase tracking-[.18em] text-green-800">
              Find your community
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-gray-900">
              Meet the organizations doing the work
            </h2>
            <p className="mt-4 leading-7 text-gray-600">
              Browse fictional organization profiles in this local preview.
              Sample review labels illustrate the interface and do not
              represent real-world verification.
            </p>
            <Link
              to="/explore-ngos"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-green-800 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-900"
            >
              Explore organizations <ArrowRight size={16} />
            </Link>
            <p className="mt-4 text-xs text-gray-500">
              Sample profiles only · no real NGO data is connected.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-gray-100 bg-white">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[.18em] text-green-800">
                Sample organizations
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-gray-900">
                Featured demo profile
              </h2>
            </div>
            <span className="rounded-full bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-900">
              Local demo data · not real verification
            </span>
          </div>
          {featuredNgos.length === 0 ? (
            <div className="mt-6 rounded-2xl border border-dashed border-gray-300 bg-gray-50 p-8 text-center"><Building2 className="mx-auto text-gray-400" size={25}/><p className="mt-3 font-semibold text-gray-800">No approved demo profiles yet</p><p className="mt-1 text-sm text-gray-500">Profiles appear here when the local demo administrator approves them.</p></div>
          ) : (
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {featuredNgos.map((ngo) => (
                <article key={ngo.id} className="rounded-2xl border border-gray-200 bg-white p-5 transition hover:border-green-200 hover:shadow-md">
                  <div className="flex items-start justify-between gap-3"><span className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 font-bold text-green-900">{ngo.name.slice(0, 2).toUpperCase()}</span><span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-amber-900"><ShieldCheck size={13}/>Demo status</span></div>
                  <h3 className="mt-4 font-semibold text-gray-900">{ngo.name}</h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-6 text-gray-600">{ngo.description || "Sample community organization profile."}</p>
                  {(ngo.city || ngo.state) && <p className="mt-3 flex items-center gap-1.5 text-xs text-gray-500"><MapPin size={14}/>{[ngo.city, ngo.state].filter(Boolean).join(", ")}</p>}
                </article>
              ))}
            </div>
          )}
          <p className="mt-4 text-xs leading-5 text-gray-500">Sample names and review states only. No real organization has been verified by this demo.</p>
        </div>
      </section>

      <section className="bg-[#f4faf5]">
        <div className="mx-auto max-w-7xl px-5 py-16 text-center sm:px-8 sm:py-20 lg:px-10">
          <p className="text-xs font-bold uppercase tracking-[.18em] text-green-800">
            Why Shareat
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-gray-900">
            Giving should feel good and straightforward
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-gray-600">
            A considered experience for people sharing what they have and
            organizations connecting it with need.
          </p>
          <div className="mx-auto mt-9 grid max-w-5xl gap-3 text-left sm:grid-cols-2">
            {why.map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 rounded-xl border border-green-100 bg-white p-4"
              >
                <CheckCircle2
                  size={19}
                  className="mt-0.5 shrink-0 text-green-700"
                />
                <p className="text-sm font-medium leading-6 text-gray-800">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10">
        <div className="rounded-2xl border border-gray-200 bg-gray-50 p-6 sm:p-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[.18em] text-green-800">
                Our impact
              </p>
              <h2 className="mt-2 text-2xl font-bold text-gray-900">
                Impact figures, when they are real
              </h2>
            </div>
            <span className="w-fit rounded-full bg-white px-3 py-1.5 text-xs font-medium text-gray-600 ring-1 ring-gray-200">
              Live platform data not connected
            </span>
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {[
              "Donations shared",
              "Organizations verified",
              "Items distributed",
            ].map((label) => (
              <div key={label} className="rounded-xl bg-white p-4">
                <p className="text-sm text-gray-500">{label}</p>
                <p className="mt-2 text-sm font-semibold text-gray-800">
                  Data will be shown after launch
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
        <div className="rounded-3xl border border-gray-200 bg-white p-6 sm:p-9">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[.18em] text-green-800">
                Community voices
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-gray-900">
                Built around everyday generosity
              </h2>
            </div>
            <span className="w-fit rounded-full bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-900">
              Illustrative demo quotes
            </span>
          </div>
          <div className="mt-7 grid gap-4 md:grid-cols-2">
            <blockquote className="rounded-2xl bg-gray-50 p-5">
              <p className="leading-7 text-gray-700">
                “I wanted to pass along things in good condition and have a
                clearer idea of where to start.”
              </p>
              <footer className="mt-4 text-sm font-semibold text-gray-900">
                A prospective donor{" "}
                <span className="font-normal text-gray-500">
                  · illustrative example
                </span>
              </footer>
            </blockquote>
            <blockquote className="rounded-2xl bg-gray-50 p-5">
              <p className="leading-7 text-gray-700">
                “A thoughtful handoff can make useful items part of someone's
                next chapter.”
              </p>
              <footer className="mt-4 text-sm font-semibold text-gray-900">
                A community organization{" "}
                <span className="font-normal text-gray-500">
                  · illustrative example
                </span>
              </footer>
            </blockquote>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8 sm:pb-20 lg:px-10">
        <div className="relative overflow-hidden rounded-3xl bg-green-900 px-6 py-10 text-white sm:px-10 sm:py-14">
          <div className="absolute -right-10 -top-20 h-64 w-64 rounded-full border-[35px] border-white/5" />
          <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-green-200">
                Give what you can. Share with care.
              </p>
              <h2 className="mt-2 max-w-xl text-3xl font-bold tracking-tight">
                Your unused items could be useful to someone else.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-6 text-green-100">
                Start by exploring organizations or learn more about how Shareat
                works.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <Link
                to="/register"
                className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-green-900 hover:bg-green-50"
              >
                Start donating <ArrowRight size={16} />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-lg border border-green-600 px-5 py-3 text-sm font-semibold text-white hover:bg-green-800"
              >
                Our mission <ChevronRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
