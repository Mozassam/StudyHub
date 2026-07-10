import { Globe, Mail, Phone, MapPin } from "lucide-react";

function Footer() {
  return (
    <footer className="bg-slate-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-10">
          <div>
            <h2 className="text-3xl font-bold text-blue-400">StudyHub</h2>

            <p className="mt-4 text-gray-400">
              A peaceful, secure and modern study space designed for students to
              achieve their goals.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-4">Quick Links</h3>

            <ul className="space-y-2 text-gray-400">
              <li>Home</li>
              <li>Facilities</li>
              <li>Gallery</li>
              <li>Pricing</li>
              <li>Contact</li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-4">Contact</h3>

            <div className="space-y-3 text-gray-400">
              <div className="flex items-center gap-3">
                <Phone size={18} />
                +91 XXXXX XXXXX
              </div>

              <div className="flex items-center gap-3">
                <Mail size={18} />
                studyhub@email.com
              </div>

              <div className="flex items-center gap-3">
                <MapPin size={18} />
                Your Address
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-4">Follow Us</h3>

            <div className="flex gap-4">
              <Globe className="cursor-pointer hover:text-blue-400" />
            </div>
          </div>
        </div>

        <hr className="my-10 border-slate-700" />

        <div className="text-center text-gray-500">
          © 2026 StudyHub. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;
