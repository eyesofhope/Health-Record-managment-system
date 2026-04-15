"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const data_1 = require("../../seed/data");
const router = (0, express_1.Router)();
// GET /appointments
router.get('/', (req, res) => {
    res.json(data_1.appointments);
});
// POST /appointments
router.post('/', (req, res) => {
    const newAppointment = { ...req.body, id: `a${data_1.appointments.length + 1}` };
    data_1.appointments.push(newAppointment);
    res.status(201).json(newAppointment);
});
// PATCH /appointments/:id/status
router.patch('/:id/status', (req, res) => {
    const idx = data_1.appointments.findIndex(a => a.id === req.params.id);
    if (idx === -1)
        return res.status(404).json({ error: 'Appointment not found' });
    data_1.appointments[idx].status = req.body.status;
    res.json(data_1.appointments[idx]);
});
exports.default = router;
