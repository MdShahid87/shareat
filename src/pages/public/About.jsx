/**
 * Renders a public-facing Shareat page and links it into the public navigation.
 */
import { HeartHandshake, Leaf, ShieldCheck } from "lucide-react";
import PageHero from "../../components/common/PageHero";

export default function About() {
  return (
    <main>
      <PageHero
        eyebrow="About Shareat"
        title="A better next step for the things you no longer need."
        description="Shareat is a donation and reuse platform designed to connect people who have useful items with community organizations working to get those items to people who need them."
      />
      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 lg:grid-cols-2 lg:items-center lg:px-10 lg:py-20">
        <div>
          <p className="text-xs font-bold uppercase tracking-[.18em] text-green-800">
            Our purpose
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-gray-900">
            Make sharing useful things feel simple.
          </h2>
          <p className="mt-4 leading-7 text-gray-600">
            Good clothes and household essentials often remain useful long after
            one household is finished with them. Shareat aims to make it easier
            to find organizations that can put those items to use, and to
            coordinate a considerate handoff.
          </p>
          <p className="mt-4 leading-7 text-gray-600">
            The platform is focused on donation and reuse. It is not a
            marketplace, and it does not support selling, fundraising, or
            payments.
          </p>
        </div>
        <img
          src="/images/shareat-community.svg"
          alt="Volunteers collaborating in a community setting"
          width="700"
          height="520"
          className="h-72 w-full rounded-3xl object-cover sm:h-96"
        />
      </section>
      <section className="bg-gray-50">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10">
          <div className="grid gap-4 md:grid-cols-3">
            {[
              {
                icon: HeartHandshake,
                title: "Care first",
                text: "We want item sharing to respect the dignity of donors, organizations, and the people they support.",
              },
              {
                icon: ShieldCheck,
                title: "Trust through clarity",
                text: "Organization information should be clear, and verification should be based on a real review process.",
              },
              {
                icon: Leaf,
                title: "Reuse with purpose",
                text: "Keeping useful items in use can help communities make better use of what is already available.",
              },
            ].map(({ icon: Icon, title, text }) => (
              <article
                key={title}
                className="rounded-2xl border border-gray-200 bg-white p-6"
              >
                <Icon size={23} className="text-green-800" />
                <h3 className="mt-4 font-semibold text-gray-900">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-gray-600">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
