import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { HeartPulse, LogOut, User, Stethoscope } from 'lucide-react';
import { getDoctorProfile, updateDoctorProfile, getDoctorPatients, updateAppointment } from '../api';

const SPECIALIZATIONS = [
  'General Physician', 'Cardiologist', 'Dermatologist', 'Neurologist',
  'Orthopedist', 'Pediatrician', 'ENT Specialist', 'Gastroenterologist',
  'Endocrinologist', 'Ophthalmologist', 'Psychiatrist', 'Pulmonologist',
  'Nephrologist', 'Gynecologist', 'Oncologist',
];

export default function Doctor() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const [profile, setProfile] = useState({ specialization: '', experience: '', degree: '', fees: '', room_no: '' });
  const [patients, setPatients] = useState([]);
  const [profileMsg, setProfileMsg] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getDoctorProfile().then(setProfile).catch(() => {});
    getDoctorPatients().then(setPatients).catch(() => {});
  }, []);

  const handleProfileSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setProfileMsg('');
    try {
      await updateDoctorProfile(profile);
      setProfileMsg('Profile updated!');
    } catch {
      setProfileMsg('Failed to update profile.');
    } finally {
      setSaving(false);
    }
  };

  const handleStatus = async (id, status) => {
    try {
      await updateAppointment(id, { status });
      setPatients((prev) => prev.map((p) => p.appointment_id === id ? { ...p, status } : p));
    } catch {}
  };

  const logout = () => { localStorage.clear(); navigate('/login'); };

  const statusColor = { pending: 'bg-yellow-100 text-yellow-700', approved: 'bg-green-100 text-green-700', rejected: 'bg-red-100 text-red-700' };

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
        <h1 className="text-2xl font-bold text-gray-800">Doctor Dashboard</h1>

        {/* Profile */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <h2 className="font-semibold text-gray-700 mb-4 flex items-center gap-2"><Stethoscope className="w-4 h-4" /> My Profile</h2>
          <form onSubmit={handleProfileSave} className="grid grid-cols-2 gap-4">
            {[
            { key: 'specialization', label: 'Specialization', type: 'select' },
              { key: 'degree', label: 'Degree', placeholder: 'e.g. MBBS, MD' },
              { key: 'experience', label: 'Experience', placeholder: 'e.g. 5 years' },
              { key: 'fees', label: 'Fees (₹)', placeholder: 'e.g. 500', type: 'number' },
              { key: 'room_no', label: 'Room No.', placeholder: 'e.g. 101' },
            ].map(({ key, label, placeholder, type }) => (
              <div key={key}>
                <label className="text-xs font-medium text-gray-600 block mb-1">{label}</label>
                {type === 'select' ? (
                  <select
                    value={profile[key] || ''}
                    onChange={(e) => setProfile({ ...profile, [key]: e.target.value })}
                    className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                  >
                    <option value="">-- Select Specialization --</option>
                    {SPECIALIZATIONS.map((s) => <option key={s}>{s}</option>)}
                  </select>
                ) : (
                  <input
                    type={type || 'text'} value={profile[key] || ''}
                    onChange={(e) => setProfile({ ...profile, [key]: e.target.value })}
                    placeholder={placeholder}
                    className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                )}
              </div>
            ))}
            <div className="col-span-2 flex items-center gap-3">
              <button type="submit" disabled={saving}
                className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-5 py-2 rounded-xl text-sm font-medium transition">
                {saving ? 'Saving...' : 'Save Profile'}
              </button>
              {profileMsg && <span className="text-sm text-green-600">{profileMsg}</span>}
            </div>
          </form>
        </div>

        {/* Assigned Patients */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <h2 className="font-semibold text-gray-700 mb-4">Assigned Patients</h2>
          {patients.length === 0 ? (
            <p className="text-sm text-gray-400">No patients assigned yet.</p>
          ) : (
            <div className="space-y-3">
              {patients.map((p) => (
                <div key={p.appointment_id} className="border border-gray-100 rounded-xl p-4">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-medium text-gray-800">{p.patient_name}</span>
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${statusColor[p.status]}`}>{p.status}</span>
                  </div>
                  <p className="text-sm text-gray-500">Symptoms: {p.symptoms}</p>
                  <p className="text-xs text-gray-400 mb-2">{new Date(p.date).toLocaleString()}</p>
                  {p.status === 'pending' && (
                    <div className="flex gap-2">
                      <button onClick={() => handleStatus(p.appointment_id, 'approved')}
                        className="text-xs bg-green-100 text-green-700 hover:bg-green-200 px-3 py-1 rounded-lg transition">Approve</button>
                      <button onClick={() => handleStatus(p.appointment_id, 'rejected')}
                        className="text-xs bg-red-100 text-red-700 hover:bg-red-200 px-3 py-1 rounded-lg transition">Reject</button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
