import { motion } from 'framer-motion';
import { Brain, CalendarCheck, ShieldCheck, FileText } from 'lucide-react';

const features = [
  {
    icon: <Brain className="w-7 h-7 text-blue-600" />,
    title: 'Smart Doctor Assignment',
    desc: 'AI-powered symptom analysis automatically assigns the most suitable doctor for your condition.',
  },
  {
    icon: <CalendarCheck className="w-7 h-7 text-blue-600" />,
    title: 'Appointment Booking',
    desc: 'Seamlessly schedule, reschedule, or cancel appointments with real-time availability.',
  },
  {
    icon: <ShieldCheck className="w-7 h-7 text-blue-600" />,
    title: 'Role-Based Access',
    desc: 'Separate dashboards for Admins, Doctors, and Patients with granular permissions.',
  },
  {
    icon: <FileText className="w-7 h-7 text-blue-600" />,
    title: 'Medical Records & Prescriptions',
    desc: 'Securely store and access patient history, lab reports, and digital prescriptions.',
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

export default function Features() {
  return (
    <section id="features" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <span className="text-blue-600 font-semibold text-sm uppercase tracking-widest">What We Offer</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-2">
            Everything You Need in One Platform
          </h2>
          <p className="text-gray-500 mt-3 max-w-xl mx-auto">
            Powerful features designed to modernize hospital workflows and improve patient outcomes.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={cardVariants}
              whileHover={{ y: -6, boxShadow: '0 20px 40px rgba(37,99,235,0.12)' }}
              className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm cursor-default transition-all duration-300"
            >
              <div className="bg-blue-50 w-14 h-14 rounded-xl flex items-center justify-center mb-4">
                {f.icon}
              </div>
              <h3 className="font-bold text-gray-800 text-lg mb-2">{f.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
