import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { HeartPulse, LogOut, Calendar, User, Stethoscope } from 'lucide-react';
import { fetchAppointments, bookAppointment, fetchDoctorBySpecialization } from '../api';

const DISEASES = [
  { label: 'Fever / Flu',            specialization: 'General Physician' },
  { label: 'Cold & Cough',           specialization: 'General Physician' },
  { label: 'Typhoid',                specialization: 'General Physician' },
  { label: 'Diabetes',               specialization: 'Endocrinologist' },
  { label: 'Thyroid Disorder',       specialization: 'Endocrinologist' },
  { label: 'Heart Problem',          specialization: 'Cardiologist' },
  { label: 'High Blood Pressure',    specialization: 'Cardiologist' },
  { label: 'Skin Rash / Acne',       specialization: 'Dermatologist' },
  { label: 'Eczema / Psoriasis',     specialization: 'Dermatologist' },
  { label: 'Bone / Joint Pain',      specialization: 'Orthopedist' },
  { label: 'Fracture',               specialization: 'Orthopedist' },
  { label: 'Eye Infection',          specialization: 'Ophthalmologist' },
  { label: 'Ear / Nose / Throat',    specialization: 'ENT Specialist' },
  { label: 'Anxiety / Depression',   specialization: 'Psychiatrist' },
  { label: 'Stomach / Digestion',    specialization: 'Gastroenterologist' },
  { label: 'Kidney Problem',         specialization: 'Nephrologist' },
  { label: 'Lung / Breathing Issue', specialization: 'Pulmonologist' },
  { label: 'Pregnancy / Gynecology', specialization: 'Gynecologist' },
  { label: 'Child Health',           specialization: 'Pediatrician' },
  { label: 'Cancer Screening',       specialization: 'Oncologist' },
];

export default function Patient() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const [appointments, setAppointments] = useState([]);
  const [selectedDisease, setSelectedDisease] = useState('');
  const [matchedDoctor, setMatchedDoctor] = useState(null);
  const [doctorLoading, setDoctorLoading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState({ text: '', type: '' });

  const load = async () => {
    try { setAppointments(await fetchAppointments()); } catch {}
  };

  useEffect(() => { load(); }, []);

  const handleDiseaseChange = async (e) => {
    const disease = e.target.value;
    setSelectedDisease(disease);
    setMatchedDoctor(null);
    setMsg({ text: '', type: '' });
    if (!disease) return;

    const spec = DISEASES.find((d) => d.label === disease)?.specialization;
    if (!spec) return;

    setDoctorLoading(true);
    try {
      const doctor = await fetchDoctorBySpecialization(spec);
      setMatchedDoctor(doctor);
    } catch {
      setMatchedDoctor(null);
    } finally {
      setDoctorLoading(false);
    }
  };

  const handleBook = async (e) => {
    e.preventDefault();
    if (!selectedDisease) return;
    setLoading(true);
    setMsg({ text: '', type: '' });
    const spec = DISEASES.find((d) => d.label === selectedDisease)?.specialization;
    try {
      await bookAppointment({ symptoms: selectedDisease, specialization: spec });
      setSelectedDisease('');
      setMatchedDoctor(null);
      setMsg({ text: 'Appointment booked successfully!', type: 'success' });
      load();
    } catch (err) {
      setMsg({ text: err.response?.data?.message || 'Booking failed.', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const logout = () => { localStorage.clear(); navigate('/login'); };

  const statusColor = {
    pending: 'bg-yellow-100 text-yellow-700',
    approved: 'bg-green-100 text-green-700',
    rejected: 'bg-red-100 text-red-700',
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm px-6 py-4 flex items-center justify-between">
        <Link to="/" onClick={() => window.scrollTo(0,0)} className="flex items-center gap-2 text-blue-600 font-bold text-lg">
          <HeartPulse className="w-5 h-5" /> MediCare HMS
        </Link>
        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-600 flex items-center gap-1"><User className="w-4 h-4" />{user.name}</span>
          <button onClick={logout} className="flex items-center gap-1 text-sm text-red-500 hover:text-red-700">
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </div>
      </nav>

      <div className="max-w-3xl mx-auto px-4 py-8 space-y-6">
        <h1 className="text-2xl font-bold text-gray-800">Patient Dashboard</h1>

        {/* Book Appointment */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <h2 className="font-semibold text-gray-700 mb-4 flex items-center gap-2">
            <Calendar className="w-4 h-4" /> Book Appointment
          </h2>
          <form onSubmit={handleBook} className="space-y-4">
            <div>
              <label className="text-sm font-medium text-gray-600 block mb-1">Select Disease / Condition</label>
              <select
                value={selectedDisease}
                onChange={handleDiseaseChange}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
              >
                <option value="">-- Choose your condition --</option>
                {DISEASES.map((d) => (
                  <option key={d.label} value={d.label}>{d.label}</option>
                ))}
              </select>
            </div>

            {/* Auto Doctor Preview */}
            {selectedDisease && (
              <div className={`rounded-xl p-4 border ${matchedDoctor ? 'border-blue-100 bg-blue-50' : 'border-gray-100 bg-gray-50'}`}>
                <p className="text-xs font-medium text-gray-500 mb-2 flex items-center gap-1">
                  <Stethoscope className="w-3 h-3" /> Recommended Specialist
                </p>
                {doctorLoading ? (
                  <p className="text-sm text-gray-400">Finding doctor...</p>
                ) : matchedDoctor ? (
                  <div className="space-y-1">
                    <p className="font-semibold text-gray-800">Dr. {matchedDoctor.name}</p>
                    <p className="text-sm text-gray-500">Specialization: {matchedDoctor.specialization}</p>
                    {matchedDoctor.degree && <p className="text-sm text-gray-500">Degree: {matchedDoctor.degree}</p>}
                    {matchedDoctor.experience && <p className="text-sm text-gray-500">Experience: {matchedDoctor.experience}</p>}
                    <div className="flex gap-4 mt-1">
                      {matchedDoctor.fees && <span className="text-sm font-medium text-blue-600">Fees: ₹{matchedDoctor.fees}</span>}
                      {matchedDoctor.room_no && <span className="text-sm text-gray-500">Room: {matchedDoctor.room_no}</span>}
                    </div>
                  </div>
                ) : (
                  <p className="text-sm text-orange-500">
                    No {DISEASES.find((d) => d.label === selectedDisease)?.specialization} available right now.
                  </p>
                )}
              </div>
            )}

            <button
              type="submit"
              disabled={loading || !selectedDisease || (!matchedDoctor && !doctorLoading)}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white py-2.5 rounded-xl text-sm font-medium transition"
            >
              {loading ? 'Booking...' : 'Book Appointment'}
            </button>

            {msg.text && (
              <p className={`text-sm ${msg.type === 'success' ? 'text-green-600' : 'text-red-500'}`}>{msg.text}</p>
            )}
          </form>
        </div>

        {/* My Appointments */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <h2 className="font-semibold text-gray-700 mb-4">My Appointments</h2>
          {appointments.length === 0 ? (
            <p className="text-sm text-gray-400">No appointments yet.</p>
          ) : (
            <div className="space-y-3">
              {appointments.map((a) => (
                <div key={a.id} className="border border-gray-100 rounded-xl p-4">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-medium text-gray-800">Dr. {a.doctor_name}</span>
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${statusColor[a.status]}`}>{a.status}</span>
                  </div>
                  <p className="text-sm text-gray-500">Condition: {a.symptoms}</p>
                  {a.specialization && <p className="text-sm text-gray-500">Specialization: {a.specialization}</p>}
                  <div className="flex gap-4 mt-1">
                    {a.room_no && <p className="text-sm text-gray-500">Room: {a.room_no}</p>}
                    {a.fees && <p className="text-sm text-gray-500">Fees: ₹{a.fees}</p>}
                  </div>
                  <p className="text-xs text-gray-400 mt-1">{new Date(a.date).toLocaleString()}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
