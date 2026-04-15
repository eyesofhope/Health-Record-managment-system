import React, { useEffect, useState } from 'react';
import axios from 'axios';

interface Document {
  id: string;
  patientId: string;
  encounterId?: string;
  type: string;
  title: string;
  fileName: string;
  uploadedBy: string;
  uploadedAt: string;
}

const DocumentsList: React.FC = () => {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    axios.get('/documents')
      .then(res => setDocuments(res.data))
      .catch(() => setError('Failed to load documents'))
      .finally(() => setLoading(false));
  }, []);

  // ...existing code...
  const { role } = require('../lib/RoleContext');
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Documents</h1>
      {loading && <div>Loading...</div>}
      {error && <div className="text-red-500">{error}</div>}
      {!loading && !error && (
        <table className="min-w-full bg-white border rounded">
          <thead>
            <tr>
              <th className="px-4 py-2 border-b">Patient ID</th>
              <th className="px-4 py-2 border-b">Encounter ID</th>
              <th className="px-4 py-2 border-b">Type</th>
              <th className="px-4 py-2 border-b">Title</th>
              <th className="px-4 py-2 border-b">File Name</th>
              <th className="px-4 py-2 border-b">Uploaded By</th>
              <th className="px-4 py-2 border-b">Uploaded At</th>
              <th className="px-4 py-2 border-b">Actions</th>
            </tr>
          </thead>
          <tbody>
            {documents.map(doc => (
              <tr key={doc.id}>
                <td className="px-4 py-2 border-b">{doc.patientId}</td>
                <td className="px-4 py-2 border-b">{doc.encounterId}</td>
                <td className="px-4 py-2 border-b">{doc.type}</td>
                <td className="px-4 py-2 border-b">{doc.title}</td>
                <td className="px-4 py-2 border-b">{doc.fileName}</td>
                <td className="px-4 py-2 border-b">{doc.uploadedBy}</td>
                <td className="px-4 py-2 border-b">{doc.uploadedAt}</td>
                <td className="px-4 py-2 border-b">
                  {/* Placeholder for view/download actions */}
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

export default DocumentsList;
