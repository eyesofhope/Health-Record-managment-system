"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const data_1 = require("../../seed/data");
const router = (0, express_1.Router)();
// GET /prescriptions
router.get('/', (req, res) => {
    res.json(data_1.prescriptions);
});
// POST /prescriptions
router.post('/', (req, res) => {
    const newPrescription = { ...req.body, id: `pr${data_1.prescriptions.length + 1}` };
    data_1.prescriptions.push(newPrescription);
    res.status(201).json(newPrescription);
});
exports.default = router;
