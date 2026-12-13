/**
 * Renders a donor page and loads or changes the signed-in demo user data through services.
 */
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Loader from "../../components/common/Loader";
import StatusBadge from "../../components/common/StatusBadge";
import DonationStatus from "../../components/donation/DonationStatus";
import { getDonationDetails } from "../../services/donationService";

export default function DonationDetails() {
  const { donationId } = useParams();
  const [donation, setDonation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    let active = true;
    getDonationDetails(donationId)
      .then((result) => {
        if (active) setDonation(result);
      })
      .catch((cause) => {
        if (active) setError(cause.message || "Could not load donation.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [donationId]);
  if (loading) return <Loader label="Loading donation details" />;
  if (error)
    return (
      <p role="alert" className="rounded-lg bg-red-50 p-4 text-sm text-red-800">
        {error}
      </p>
    );
  if (!donation) return null;
  const fmt = (value) =>
    value ? new Date(value).toLocaleString() : "Not scheduled";
  return (
    <div className="mx-auto max-w-5xl">
      <Link
        to="/donor/donations"
        className="text-sm font-medium text-green-800 hover:underline"
      >
        ← Donation history
      </Link>
      <div className="mt-3 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            {donation.item_name}
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Submitted {fmt(donation.created_at)}
          </p>
        </div>
        <StatusBadge status={donation.status.replaceAll("_", " ")} />
      </div>
      <div className="mt-6 grid gap-5 lg:grid-cols-[1.3fr_.7fr]">
        <section className="space-y-5">
          <article className="rounded-2xl border border-gray-200 bg-white p-5">
            <h2 className="font-semibold text-gray-900">Item information</h2>
            <dl className="mt-4 grid grid-cols-2 gap-4 text-sm">
              <div>
                <dt className="text-gray-500">Category</dt>
                <dd className="mt-1 font-medium">{donation.category}</dd>
              </div>
              <div>
                <dt className="text-gray-500">Condition</dt>
                <dd className="mt-1 font-medium capitalize">
                  {donation.condition}
                </dd>
              </div>
              <div>
                <dt className="text-gray-500">Quantity</dt>
                <dd className="mt-1 font-medium">{donation.quantity}</dd>
              </div>
              <div>
                <dt className="text-gray-500">Organization</dt>
                <dd className="mt-1 font-medium">
                  {donation.ngos?.name || "No preference selected"}
                </dd>
              </div>
              <div className="col-span-2">
                <dt className="text-gray-500">Description</dt>
                <dd className="mt-1 whitespace-pre-wrap">
                  {donation.description || "No additional details."}
                </dd>
              </div>
            </dl>
          </article>
          <article className="rounded-2xl border border-gray-200 bg-white p-5">
            <h2 className="font-semibold text-gray-900">Pickup details</h2>
            <p className="mt-3 text-sm text-gray-700">
              {donation.pickup_address}, {donation.pickup_city}{" "}
              {donation.pickup_postal_code}
            </p>
            <p className="mt-2 text-sm text-gray-700">
              Preferred: {fmt(donation.pickupRequest?.requested_at)}
            </p>
            {donation.pickupRequest?.scheduled_at && (
              <p className="mt-2 text-sm">
                Confirmed collection: {fmt(donation.pickupRequest.scheduled_at)}
              </p>
            )}
            {["pending", "accepted"].includes(donation.status) && (
              <Link
                to={"/donor/donations/" + donation.id + "/schedule"}
                className="mt-4 inline-flex text-sm font-semibold text-green-800 hover:underline"
              >
                Update preferred time
              </Link>
            )}
          </article>
          {donation.images.length > 0 && (
            <article className="rounded-2xl border border-gray-200 bg-white p-5">
              <h2 className="font-semibold">Photos</h2>
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {donation.images.map((image) => (
                  <img
                    key={image.id}
                    src={image.url}
                    alt="Donation item"
                    className="h-36 w-full rounded-lg object-cover"
                  />
                ))}
              </div>
            </article>
          )}
        </section>
        <aside className="rounded-2xl border border-gray-200 bg-white p-5"><DonationStatus status={donation.status} history={donation.history}/></aside>
      </div>
    </div>
  );
}
