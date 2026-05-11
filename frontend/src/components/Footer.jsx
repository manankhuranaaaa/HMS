import { HeartPulse, X, Globe, Share2, Link } from 'lucide-react';

const links = {
  Company: ['About', 'Careers', 'Blog'],
  Support: ['Contact', 'FAQ', 'Privacy Policy'],
  Services: ['Appointments', 'Doctors', 'Records'],
};

const socials = [
  { icon: <X className="w-4 h-4" />, href: '#' },
  { icon: <Globe className="w-4 h-4" />, href: '#' },
  { icon: <Share2 className="w-4 h-4" />, href: '#' },
  { icon: <Link className="w-4 h-4" />, href: '#' },
];

export default function Footer() {
  return (
    <footer id="contact" className="bg-gray-900 text-gray-400 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 text-white font-bold text-xl mb-3">
              <HeartPulse className="w-6 h-6 text-blue-400" /> MediCare HMS
            </div>
            <p className="text-sm leading-relaxed">
              Modernizing healthcare management with smart technology and seamless workflows.
            </p>
            <div className="flex gap-3 mt-5">
              {socials.map((s, i) => (
                <a key={i} href={s.href} className="bg-gray-800 hover:bg-blue-600 text-gray-400 hover:text-white p-2 rounded-lg transition-all duration-200">
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link Groups */}
          {Object.entries(links).map(([group, items]) => (
            <div key={group}>
              <h4 className="text-white font-semibold mb-4">{group}</h4>
              <ul className="space-y-2">
                {items.map((item) => (
                  <li key={item}>
                    <a href="#" className="hover:text-blue-400 text-sm transition-colors duration-200">{item}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-800 pt-6 text-center text-sm">
          © {new Date().getFullYear()} MediCare HMS. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
