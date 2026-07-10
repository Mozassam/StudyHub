import heroImage from "../../assets/images/hero.png";

function Hero() {
  return (
    <section
      id="home"
      className="relative h-screen bg-cover bg-center"
      style={{ backgroundImage: `url(${heroImage})` }}
    >
      <div className="absolute inset-0 bg-black/60"></div>

      <div className="relative z-10 flex items-center h-full">
        <div className="max-w-7xl mx-auto px-6">

          <span className="bg-blue-600 text-white px-4 py-2 rounded-full">
            Premium Study Space
          </span>

          <h1 className="text-6xl md:text-7xl font-bold text-white mt-6 leading-tight">
            Study Smarter.
            <br />
            Achieve More.
          </h1>

          <p className="text-xl text-gray-200 mt-6 max-w-2xl">
            Experience a peaceful study environment with
            air conditioning, high-speed Wi-Fi, CCTV security,
            comfortable seating and complete focus.
          </p>

          <div className="flex gap-5 mt-10">

            <button className="bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-xl text-white font-semibold transition">
              Join Now
            </button>

            <button className="border border-white px-8 py-4 rounded-xl text-white hover:bg-white hover:text-black transition">
              Explore
            </button>

          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;