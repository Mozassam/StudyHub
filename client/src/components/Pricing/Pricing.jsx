import { Check } from "lucide-react";

const plans = [
  {
    title: "Daily Pass",
    price: "₹100",
    duration: "/Day",
    features: [
      "High-Speed Wi-Fi",
      "Air Conditioned",
      "RO Drinking Water",
      "Power Backup",
    ],
  },
  {
    title: "Monthly Plan",
    price: "₹1500",
    duration: "/Month",
    featured: true,
    features: [
      "Reserved Seat",
      "High-Speed Wi-Fi",
      "Air Conditioned",
      "RO Drinking Water",
      "Power Backup",
      "24×7 CCTV Security",
    ],
  },
  {
    title: "Quarterly Plan",
    price: "₹4000",
    duration: "/3 Months",
    features: [
      "Reserved Seat",
      "Priority Support",
      "Locker Facility",
      "Unlimited Wi-Fi",
      "Power Backup",
      "CCTV Security",
    ],
  },
];

function Pricing() {
  return (
    <section id="pricing" className="bg-slate-50 py-24">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-slate-800">
            Membership Plans
          </h2>

          <p className="mt-4 text-gray-600 text-lg">
            Choose the plan that suits your study schedule.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {plans.map((plan) => (
            <div
              key={plan.title}
              className={`rounded-2xl p-8 shadow-lg transition hover:-translate-y-2 hover:shadow-2xl ${
                plan.featured
                  ? "bg-blue-600 text-white"
                  : "bg-white"
              }`}
            >
              <h3 className="text-3xl font-bold mb-4">
                {plan.title}
              </h3>

              <div className="mb-8">
                <span className="text-5xl font-bold">
                  {plan.price}
                </span>

                <span>{plan.duration}</span>
              </div>

              <ul className="space-y-4">

                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-3"
                  >
                    <Check size={18} />
                    {feature}
                  </li>
                ))}

              </ul>

              <button
                className={`mt-10 w-full py-3 rounded-xl font-semibold ${
                  plan.featured
                    ? "bg-white text-blue-600"
                    : "bg-blue-600 text-white"
                }`}
              >
                Join Now
              </button>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Pricing;