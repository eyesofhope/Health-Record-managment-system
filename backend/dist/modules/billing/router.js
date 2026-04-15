"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const data_1 = require("../../seed/data");
const router = (0, express_1.Router)();
// GET /billing (for compatibility with frontend)
router.get('/', (req, res) => {
    res.json(data_1.invoices);
});
// GET /billing/invoices
router.get('/invoices', (req, res) => {
    res.json(data_1.invoices);
});
exports.default = router;
