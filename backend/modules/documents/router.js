"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const data_1 = require("../../seed/data");
const router = (0, express_1.Router)();
// GET /documents
router.get('/', (req, res) => {
    res.json(data_1.documents);
});
// POST /documents
router.post('/', (req, res) => {
    const newDocument = { ...req.body, id: `d${data_1.documents.length + 1}` };
    data_1.documents.push(newDocument);
    res.status(201).json(newDocument);
});
exports.default = router;
