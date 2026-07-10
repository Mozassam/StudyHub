import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Aman Kumar",
    course: "B.Tech Student",
    review:
      "A peaceful environment with excellent facilities. The individual cabins really help me stay focused.",
  },
  {
    name: "Priya Singh",
    course: "UPSC Aspirant",
    review:
      "High-speed Wi-Fi, comfortable seating, and a quiet atmosphere make this my favorite place to study.",
  },
  {
    name: "Rahul Verma",
    course: "SSC Aspirant",
    review:
      "The best study room in the area. Clean, secure, and very well managed.",
  },
];

function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-slate-800">
            What Our Students Say
          </h2>

          <p className="mt-4 text-lg text-gray-600">
            Real feedback from students who study with us.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {testimonials.map((student) => (
            <div
              key={student.name}
              className="bg-slate-50 rounded-2xl p-8 shadow-lg hover:shadow-xl transition"
            >
              <div className="flex mb-4">
                {[...Array(5)].map((_, index) => (
                  <Star
                    key={index}
                    size={18}
                    className="text-yellow-400 fill-yellow-400"
                  />
                ))}
              </div>

              <p className="text-gray-600 leading-7">
                "{student.review}"
              </p>

              <div className="mt-8">
                <h3 className="font-bold text-xl">
                  {student.name}
                </h3>

                <p className="text-gray-500">
                  {student.course}
                </p>
              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Testimonials;