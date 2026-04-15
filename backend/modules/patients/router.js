"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const data_1 = require("../../seed/data");
const router = (0, express_1.Router)();
// GET /patients
router.get('/', (req, res) => {
    res.json(data_1.patients);
});
// GET /patients/:id
router.get('/:id', (req, res) => {
    const patient = data_1.patients.find(p => p.id === req.params.id);
    if (!patient)
        return res.status(404).json({ error: 'Patient not found' });
    res.json(patient);
});
// POST /patients
router.post('/', (req, res) => {
    const newPatient = { ...req.body, id: `p${data_1.patients.length + 1}` };
    data_1.patients.push(newPatient);
    res.status(201).json(newPatient);
});
// PUT /patients/:id
router.put('/:id', (req, res) => {
    const idx = data_1.patients.findIndex(p => p.id === req.params.id);
    if (idx === -1)
        return res.status(404).json({ error: 'Patient not found' });
    data_1.patients[idx] = { ...data_1.patients[idx], ...req.body };
    res.json(data_1.patients[idx]);
});
exports.default = router;
