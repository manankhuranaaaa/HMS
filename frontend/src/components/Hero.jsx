import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CalendarCheck } from 'lucide-react';

export default function Hero() {
  const navigate = useNavigate();

  return (
    <section className="min-h-[90vh] bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center">
      <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12 items-center">
        {/* Left */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <span className="inline-block bg-blue-100 text-blue-700 text-sm font-semibold px-4 py-1.5 rounded-full">
            🏥 Next-Gen Healthcare Platform
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
            Smart Healthcare <br />
            <span className="text-blue-600">Management System</span>
          </h1>
          <p className="text-gray-500 text-lg leading-relaxed max-w-md">
            Book appointments, manage doctors, and streamline hospital operations efficiently — all in one place.
          </p>
          <div className="flex flex-wrap gap-4">
            <button
              onClick={() => navigate('/signup')}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-200 shadow-md hover:shadow-lg"
            >
              Get Started <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => navigate('/login')}
              className="flex items-center gap-2 border-2 border-blue-600 text-blue-600 hover:bg-blue-50 px-6 py-3 rounded-xl font-semibold transition-all duration-200"
            >
              <CalendarCheck className="w-4 h-4" /> Book Appointment
            </button>
          </div>

          {/* Stats */}
          <div className="flex gap-8 pt-4">
            {[['500+', 'Doctors'], ['10K+', 'Patients'], ['98%', 'Satisfaction']].map(([num, label]) => (
              <div key={label}>
                <p className="text-2xl font-bold text-blue-600">{num}</p>
                <p className="text-sm text-gray-500">{label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right — Medical Illustration */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex justify-center"
        >
          <div className="relative w-full max-w-md">
            <div className="absolute inset-0 bg-blue-200 rounded-full blur-3xl opacity-30" />
            <img
              src="https://img.freepik.com/free-vector/doctor-character-background_1270-84.jpg"
              alt="Doctor Illustration"
              className="relative rounded-3xl shadow-2xl w-full object-cover"
            />
            {/* Floating card */}
            <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3">
              <div className="bg-green-100 p-2 rounded-xl">
                <CalendarCheck className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-xs text-gray-500">Next Appointment</p>
                <p className="text-sm font-semibold text-gray-800">Dr. Sarah — Today 3PM</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
