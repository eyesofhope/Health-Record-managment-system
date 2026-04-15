import React, { useEffect, useState } from 'react';
import axios from 'axios';

interface Patient {
  id: string;
  mrn: string;
  name: string;
  dob: string;
  gender: string;
  phone: string;
  address: string;
  bloodGroup?: string;
  allergies?: string[];
  insurance?: string;
}

const Patients: React.FC = () => {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    axios.get('/patients')
      .then(res => setPatients(res.data))
      .catch(() => setError('Failed to load patients'))
      .finally(() => setLoading(false));
  }, []);

  // ...existing code...
  const { role } = require('../lib/RoleContext');
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Patients</h1>
      {loading && <div>Loading...</div>}
      {error && <div className="text-red-500">{error}</div>}
      {!loading && !error && (
        <table className="min-w-full bg-white border rounded">
          <thead>
            <tr>
              <th className="px-4 py-2 border-b">MRN</th>
              <th className="px-4 py-2 border-b">Name</th>
              <th className="px-4 py-2 border-b">DOB</th>
              <th className="px-4 py-2 border-b">Gender</th>
              <th className="px-4 py-2 border-b">Phone</th>
              <th className="px-4 py-2 border-b">Actions</th>
            </tr>
          </thead>
          <tbody>
            {patients.map(patient => (
              <tr key={patient.id}>
                <td className="px-4 py-2 border-b">{patient.mrn}</td>
                <td className="px-4 py-2 border-b">{patient.name}</td>
                <td className="px-4 py-2 border-b">{patient.dob}</td>
                <td className="px-4 py-2 border-b">{patient.gender}</td>
                <td className="px-4 py-2 border-b">{patient.phone}</td>
                <td className="px-4 py-2 border-b">
                  {/* Placeholder for view/edit actions */}
                  <button className="text-blue-600 hover:underline" disabled={role === 'patient'}>View</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Patients;
