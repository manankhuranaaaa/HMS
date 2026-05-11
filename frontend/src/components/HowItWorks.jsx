import { motion } from 'framer-motion';
import { UserPlus, Stethoscope, UserCheck, ClipboardCheck } from 'lucide-react';

const steps = [
  { icon: <UserPlus className="w-7 h-7" />, title: 'Register / Login', desc: 'Create your account as a patient or doctor.' },
  { icon: <Stethoscope className="w-7 h-7" />, title: 'Enter Symptoms', desc: 'Describe your symptoms through our smart form.' },
  { icon: <UserCheck className="w-7 h-7" />, title: 'Get Doctor Assigned', desc: 'System matches you with the best specialist.' },
  { icon: <ClipboardCheck className="w-7 h-7" />, title: 'Admin Approval', desc: 'Admin reviews and confirms your appointment.' },
];

export default function HowItWorks() {
  return (
    <section className="py-20 bg-gradient-to-br from-blue-600 to-indigo-700">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <span className="text-blue-200 font-semibold text-sm uppercase tracking-widest">Simple Process</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mt-2">How It Works</h2>
          <p className="text-blue-100 mt-3 max-w-xl mx-auto">Get started in 4 easy steps</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {/* Connector line (desktop) */}
          <div className="hidden lg:block absolute top-10 left-[12.5%] right-[12.5%] h-0.5 bg-blue-400/40" />

          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              className="relative flex flex-col items-center text-center"
            >
              <div className="relative z-10 bg-white text-blue-600 w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg mb-4">
                {step.icon}
                <span className="absolute -top-2 -right-2 bg-blue-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center">
                  {i + 1}
                </span>
              </div>
              <h3 className="text-white font-bold text-lg mb-1">{step.title}</h3>
              <p className="text-blue-100 text-sm">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
