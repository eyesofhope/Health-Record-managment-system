import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Cloud-Based E-Health Record Management System API');
});




import patientsRouter from '../modules/patients/router';
import appointmentsRouter from '../modules/appointments/router';
import encountersRouter from '../modules/encounters/router';

import prescriptionsRouter from '../modules/prescriptions/router';

import documentsRouter from '../modules/documents/router';

import billingRouter from '../modules/billing/router';
import auditRouter from '../modules/audit/router';

app.use('/patients', patientsRouter);
app.use('/appointments', appointmentsRouter);
app.use('/encounters', encountersRouter);

app.use('/prescriptions', prescriptionsRouter);

app.use('/documents', documentsRouter);

app.use('/billing', billingRouter);
app.use('/audit-logs', auditRouter);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
