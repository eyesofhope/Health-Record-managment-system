import React, { useEffect, useState } from 'react';
import axios from 'axios';

interface Prescription {
  id: string;
  patientId: string;
  encounterId: string;
  medicationName: string;
  dosage: string;
  frequency: string;
  duration: string;
  instructions?: string;
  status: string;
}

const PrescriptionsList: React.FC = () => {
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    axios.get('/prescriptions')
      .then(res => setPrescriptions(res.data))
      .catch(() => setError('Failed to load prescriptions'))
      .finally(() => setLoading(false));
  }, []);

  // ...existing code...
  const { role } = require('../lib/RoleContext');
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Prescriptions</h1>
      {loading && <div>Loading...</div>}
      {error && <div className="text-red-500">{error}</div>}
      {!loading && !error && (
        <table className="min-w-full bg-white border rounded">
          <thead>
            <tr>
              <th className="px-4 py-2 border-b">Patient ID</th>
              <th className="px-4 py-2 border-b">Encounter ID</th>
              <th className="px-4 py-2 border-b">Medication</th>
              <th className="px-4 py-2 border-b">Dosage</th>
              <th className="px-4 py-2 border-b">Frequency</th>
              <th className="px-4 py-2 border-b">Duration</th>
              <th className="px-4 py-2 border-b">Status</th>
              <th className="px-4 py-2 border-b">Actions</th>
            </tr>
          </thead>
          <tbody>
            {prescriptions.map(pr => (
              <tr key={pr.id}>
                <td className="px-4 py-2 border-b">{pr.patientId}</td>
                <td className="px-4 py-2 border-b">{pr.encounterId}</td>
                <td className="px-4 py-2 border-b">{pr.medicationName}</td>
                <td className="px-4 py-2 border-b">{pr.dosage}</td>
                <td className="px-4 py-2 border-b">{pr.frequency}</td>
                <td className="px-4 py-2 border-b">{pr.duration}</td>
                <td className="px-4 py-2 border-b">{pr.status}</td>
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

export default PrescriptionsList;
