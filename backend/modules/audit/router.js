"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const data_1 = require("../../seed/data");
const router = (0, express_1.Router)();
// GET /audit-logs
router.get('/', (req, res) => {
    res.json(data_1.auditLogs);
});
// POST /audit-logs
router.post('/', (req, res) => {
    const newLog = { ...req.body, id: `al${data_1.auditLogs.length + 1}` };
    data_1.auditLogs.push(newLog);
    res.status(201).json(newLog);
});
exports.default = router;
