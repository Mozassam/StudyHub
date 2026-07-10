import {
  Wifi,
  Snowflake,
  ShieldCheck,
  BookOpen,
  BatteryCharging,
  Coffee,
} from "lucide-react";

const features = [
  {
    title: "High-Speed Wi-Fi",
    description: "Stay connected with uninterrupted high-speed internet.",
    icon: Wifi,
  },
  {
    title: "Air Conditioned",
    description: "Comfortable temperature for productive study sessions.",
    icon: Snowflake,
  },
  {
    title: "24×7 CCTV Security",
    description: "A safe and secure environment for every student.",
    icon: ShieldCheck,
  },
  {
    title: "Silent Study Zone",
    description: "Noise-free cabins designed for maximum concentration.",
    icon: BookOpen,
  },
  {
    title: "Power Backup",
    description: "Continue studying even during power outages.",
    icon: BatteryCharging,
  },
  {
    title: "Tea & Coffee Area",
    description: "Take refreshing breaks whenever you need.",
    icon: Coffee,
  },
];

function Features() {
  return (
    <section id="features" className="bg-slate-50 py-24">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-slate-800">
            Why Choose StudyHub?
          </h2>

          <p className="mt-5 text-gray-600 text-lg">
            Everything you need for a productive and peaceful study experience.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="bg-white rounded-2xl p-8 shadow-md hover:shadow-xl hover:-translate-y-2 transition duration-300"
              >
                <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center mb-6">
                  <Icon size={34} className="text-blue-600" />
                </div>

                <h3 className="text-2xl font-semibold mb-3">
                  {feature.title}
                </h3>

                <p className="text-gray-600 leading-7">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default Features;