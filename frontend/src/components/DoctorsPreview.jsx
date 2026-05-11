import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Star, DollarSign } from 'lucide-react';
// import { fetchDoctors } from '../api'; // Uncomment when backend is ready

const DUMMY_DOCTORS = [
  { id: 1, name: 'Dr. Manan Khurana', specialization: 'Cardiologist', experience: '12 Years', fees: '₹1000', rating: 4.9, avatar: 'https://randomuser.me/api/portraits/men/32.jpg' },
  { id: 2, name: 'Dr. Manya Arora', specialization: 'Neurologist', experience: '9 Years', fees: '₹800', rating: 4.8, avatar: 'https://randomuser.me/api/portraits/women/44.jpg' },
  { id: 3, name: 'Dr. Pryajn Malhotra', specialization: 'Dermatologist', experience: '7 Years', fees: '₹600', rating: 4.7, avatar: 'https://randomuser.me/api/portraits/men/75.jpg' },
  { id: 4, name: 'Dr. Sagar Virmani', specialization: 'Orthopedic', experience: '15 Years', fees: '₹700', rating: 4.9, avatar: 'https://randomuser.me/api/portraits/men/52.jpg' },
];

export default function DoctorsPreview() {
  const [doctors, setDoctors] = useState(DUMMY_DOCTORS);

  useEffect(() => {
    // TODO: Replace with real API call when backend is ready
    // fetchDoctors().then(setDoctors).catch(() => setDoctors(DUMMY_DOCTORS));
  }, []);

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <span className="text-blue-600 font-semibold text-sm uppercase tracking-widest">Our Team</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-2">Meet Our Specialists</h2>
          <p className="text-gray-500 mt-3 max-w-xl mx-auto">
            Experienced doctors ready to provide the best care for you.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {doctors.map((doc, i) => (
            <motion.div
              key={doc.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ y: -4 }}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden transition-all duration-300 hover:shadow-md"
            >
              <div className="bg-gradient-to-br from-blue-50 to-indigo-100 p-6 flex justify-center">
                <img src={doc.avatar} alt={doc.name} className="w-24 h-24 rounded-full object-cover ring-4 ring-white shadow" />
              </div>
              <div className="p-5">
                <h3 className="font-bold text-gray-800 text-lg">{doc.name}</h3>
                <p className="text-blue-600 text-sm font-medium mt-0.5">{doc.specialization}</p>
                <div className="flex items-center justify-between mt-3 text-sm text-gray-500">
                  <span>🩺 {doc.experience}</span>
                  <span className="flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" /> {doc.rating}
                  </span>
                </div>
                <div className="flex items-center gap-1 mt-1 text-sm text-gray-500">
                  <DollarSign className="w-3.5 h-3.5" /> Consultation: {doc.fees}
                </div>
                <button className="mt-4 w-full bg-blue-50 hover:bg-blue-600 hover:text-white text-blue-600 font-semibold py-2 rounded-xl text-sm transition-all duration-200">
                  Book Now
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-10">
          <button className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-8 py-3 rounded-xl font-semibold transition-all duration-200">
            View All Doctors
          </button>
        </div>
      </div>
    </section>
  );
}
