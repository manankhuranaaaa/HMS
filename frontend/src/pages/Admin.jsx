import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { HeartPulse, LogOut, User, ShieldCheck, Stethoscope, Clock } from 'lucide-react';
import { fetchAppointments, updateAppointment, fetchDoctors, fetchPendingDoctors, approveDoctor } from '../api';

export default function Admin() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const [appointments, setAppointments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [pendingDoctors, setPendingDoctors] = useState([]);

  const load = async () => {
    try {
      const [appts, docs, pending] = await Promise.all([
        fetchAppointments(),
        fetchDoctors(),
        fetchPendingDoctors(),
      ]);
      setAppointments(appts);
      setDoctors(docs);
      setPendingDoctors(pending);
    } catch {}
  };

  useEffect(() => { load(); }, []);

  const handleApproveDoctor = async (id) => {
    try {
      await approveDoctor(id);
      await load(); // refresh both lists
    } catch {}
  };

  const handleUpdate = async (id, status, doctor_id) => {
    try {
      await updateAppointment(id, { status, doctor_id });
      setAppointments((prev) => prev.map((a) => a.id === id ? { ...a, status } : a));
    } catch {}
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

      <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
        <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
          <ShieldCheck className="w-6 h-6 text-blue-600" /> Admin Dashboard
        </h1>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl shadow-sm p-5 text-center">
            <p className="text-3xl font-bold text-blue-600">{appointments.length}</p>
            <p className="text-sm text-gray-500 mt-1">Total Appointments</p>
          </div>
          <div className="bg-white rounded-2xl shadow-sm p-5 text-center">
            <p className="text-3xl font-bold text-yellow-500">{appointments.filter((a) => a.status === 'pending').length}</p>
            <p className="text-sm text-gray-500 mt-1">Pending Appointments</p>
          </div>
          <div className="bg-white rounded-2xl shadow-sm p-5 text-center">
            <p className="text-3xl font-bold text-orange-500">{pendingDoctors.length}</p>
            <p className="text-sm text-gray-500 mt-1">Pending Doctors</p>
          </div>
          <div className="bg-white rounded-2xl shadow-sm p-5 text-center">
            <p className="text-3xl font-bold text-green-500">{doctors.length}</p>
            <p className="text-sm text-gray-500 mt-1">Approved Doctors</p>
          </div>
        </div>

        {/* Pending Doctors */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <h2 className="font-semibold text-gray-700 mb-4 flex items-center gap-2">
            <Clock className="w-4 h-4 text-orange-500" /> Pending Doctors
          </h2>
          {pendingDoctors.length === 0 ? (
            <p className="text-sm text-gray-400">No pending doctor approvals.</p>
          ) : (
            <div className="space-y-3">
              {pendingDoctors.map((d) => (
                <div key={d.id} className="border border-orange-100 bg-orange-50 rounded-xl p-4 flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-800">Dr. {d.name}</p>
                    <p className="text-sm text-gray-500">{d.email}</p>
                    <div className="flex gap-4 mt-1 text-sm text-gray-500">
                      {d.specialization && <span>Specialization: {d.specialization}</span>}
                      {d.degree && <span>Degree: {d.degree}</span>}
                      {d.experience && <span>Experience: {d.experience}</span>}
                      {d.fees && <span>Fees: ₹{d.fees}</span>}
                      {d.room_no && <span>Room: {d.room_no}</span>}
                    </div>
                  </div>
                  <button
                    onClick={() => handleApproveDoctor(d.id)}
                    className="bg-green-600 hover:bg-green-700 text-white text-sm px-4 py-2 rounded-xl transition"
                  >
                    Approve
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Registered (Approved) Doctors */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <h2 className="font-semibold text-gray-700 mb-4 flex items-center gap-2">
            <Stethoscope className="w-4 h-4 text-green-600" /> Registered Doctors
          </h2>
          {doctors.length === 0 ? (
            <p className="text-sm text-gray-400">No approved doctors yet.</p>
          ) : (
            <div className="grid grid-cols-2 gap-3">
              {doctors.map((d) => (
                <div key={d.id} className="border border-gray-100 rounded-xl p-4">
                  <p className="font-medium text-gray-800">Dr. {d.name}</p>
                  {d.specialization && <p className="text-sm text-gray-500">Specialization: {d.specialization}</p>}
                  {d.degree && <p className="text-sm text-gray-500">Degree: {d.degree}</p>}
                  {d.experience && <p className="text-sm text-gray-500">Experience: {d.experience}</p>}
                  <div className="flex gap-3 mt-1">
                    {d.fees && <span className="text-xs text-blue-600 font-medium">Fees: ₹{d.fees}</span>}
                    {d.room_no && <span className="text-xs text-gray-500">Room: {d.room_no}</span>}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Appointments */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <h2 className="font-semibold text-gray-700 mb-4">All Appointments</h2>
          {appointments.length === 0 ? (
            <p className="text-sm text-gray-400">No appointments found.</p>
          ) : (
            <div className="space-y-3">
              {appointments.map((a) => (
                <div key={a.id} className="border border-gray-100 rounded-xl p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium text-gray-800">{a.patient_name}</span>
                        <span className="text-gray-400 text-xs">→</span>
                        <span className="text-gray-600 text-sm">Dr. {a.doctor_name}</span>
                        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusColor[a.status]}`}>{a.status}</span>
                      </div>
                      <p className="text-sm text-gray-500">Symptoms: {a.symptoms}</p>
                      <p className="text-xs text-gray-400">{new Date(a.date).toLocaleString()}</p>
                    </div>
                    <div className="flex flex-col gap-2 min-w-fit">
                      <select
                        defaultValue={a.doctor_id}
                        onChange={(e) => handleUpdate(a.id, a.status, e.target.value)}
                        className="text-xs border border-gray-200 rounded-lg px-2 py-1 focus:outline-none focus:ring-1 focus:ring-blue-400"
                      >
                        {doctors.map((d) => (
                          <option key={d.id} value={d.id}>Dr. {d.name} ({d.specialization || 'General'})</option>
                        ))}
                      </select>
                      {a.status === 'pending' && (
                        <div className="flex gap-1">
                          <button onClick={() => handleUpdate(a.id, 'approved', null)}
                            className="flex-1 text-xs bg-green-100 text-green-700 hover:bg-green-200 px-2 py-1 rounded-lg transition">Approve</button>
                          <button onClick={() => handleUpdate(a.id, 'rejected', null)}
                            className="flex-1 text-xs bg-red-100 text-red-700 hover:bg-red-200 px-2 py-1 rounded-lg transition">Reject</button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
