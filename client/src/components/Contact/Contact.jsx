import { Phone, Mail, MapPin, Clock } from "lucide-react";

function Contact() {
  return (
    <section id="contact" className="py-24 bg-slate-100">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold">Contact Us</h2>
          <p className="mt-4 text-gray-600">
            We'd love to help you find the perfect study space.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">

          <div className="space-y-8">

            <div className="flex items-center gap-4">
              <Phone className="text-blue-600" />
              <span>+91 XXXXX XXXXX</span>
            </div>

            <div className="flex items-center gap-4">
              <Mail className="text-blue-600" />
              <span>studyhub@email.com</span>
            </div>

            <div className="flex items-center gap-4">
              <MapPin className="text-blue-600" />
              <span>Your Address Here</span>
            </div>

            <div className="flex items-center gap-4">
              <Clock className="text-blue-600" />
              <span>6:00 AM – 11:00 PM</span>
            </div>

          </div>

          <form className="bg-white rounded-2xl shadow-lg p-8 space-y-5">

            <input
              type="text"
              placeholder="Your Name"
              className="w-full border rounded-lg p-3"
            />

            <input
              type="email"
              placeholder="Email"
              className="w-full border rounded-lg p-3"
            />

            <textarea
              rows="5"
              placeholder="Message"
              className="w-full border rounded-lg p-3"
            ></textarea>

            <button
              className="w-full bg-blue-600 text-white py-3 rounded-lg"
            >
              Send Message
            </button>

          </form>

        </div>

      </div>
    </section>
  );
}

export default Contact;