import gallery1 from "../../assets/images/gallery1.png";
import gallery2 from "../../assets/images/gallery2.png";
import gallery3 from "../../assets/images/gallery3.png";
import gallery4 from "../../assets/images/gallery4.png";

const facilities = [
  {
    title: "Individual Study Cabins",
    image: gallery1,
    description: "Private cabins designed for maximum focus and productivity."
  },
  {
    title: "Modern Entrance",
    image: gallery2,
    description: "A clean and welcoming entrance for students."
  },
  {
    title: "Premium Study Area",
    image: gallery3,
    description: "Comfortable seating with a peaceful learning environment."
  },
  {
    title: "Refreshment Zone",
    image: gallery4,
    description: "Take short breaks with tea, coffee and refreshments."
  }
];

function Facilities() {
  return (
    <section id="facilities" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold">
            Our Facilities
          </h2>

          <p className="text-gray-600 mt-4 text-lg">
            Everything you need for a productive study experience.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10">

          {facilities.map((facility) => (
            <div
              key={facility.title}
              className="rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300"
            >
              <img
                src={facility.image}
                alt={facility.title}
                className="w-full h-72 object-cover hover:scale-105 transition duration-500"
              />

              <div className="p-6">
                <h3 className="text-2xl font-semibold">
                  {facility.title}
                </h3>

                <p className="text-gray-600 mt-3">
                  {facility.description}
                </p>
              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Facilities;