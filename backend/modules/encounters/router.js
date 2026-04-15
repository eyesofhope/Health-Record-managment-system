"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const data_1 = require("../../seed/data");
const router = (0, express_1.Router)();
// GET /encounters
router.get('/', (req, res) => {
    res.json(data_1.encounters);
});
// POST /encounters
router.post('/', (req, res) => {
    const newEncounter = { ...req.body, id: `e${data_1.encounters.length + 1}` };
    data_1.encounters.push(newEncounter);
    res.status(201).json(newEncounter);
});
exports.default = router;
