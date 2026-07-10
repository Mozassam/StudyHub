import { Users, Armchair, ShieldCheck, Wifi } from "lucide-react";

const stats = [
  {
    icon: Users,
    number: "500+",
    title: "Students",
  },
  {
    icon: Armchair,
    number: "45+",
    title: "Seats",
  },
  {
    icon: ShieldCheck,
    number: "24×7",
    title: "Security",
  },
  {
    icon: Wifi,
    number: "High-Speed",
    title: "Wi-Fi",
  },
];

function Stats() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="bg-slate-50 rounded-xl shadow-md p-6 text-center"
              >
                <Icon className="mx-auto text-blue-600 mb-4" size={40} />
                <h2 className="text-3xl font-bold">{item.number}</h2>
                <p className="text-gray-600">{item.title}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Stats;