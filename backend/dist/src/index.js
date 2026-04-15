"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const app = (0, express_1.default)();
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.get('/', (req, res) => {
    res.send('Cloud-Based E-Health Record Management System API');
});
const router_1 = __importDefault(require("../modules/patients/router"));
const router_2 = __importDefault(require("../modules/appointments/router"));
const router_3 = __importDefault(require("../modules/encounters/router"));
const router_4 = __importDefault(require("../modules/prescriptions/router"));
const router_5 = __importDefault(require("../modules/documents/router"));
const router_6 = __importDefault(require("../modules/billing/router"));
const router_7 = __importDefault(require("../modules/audit/router"));
app.use('/patients', router_1.default);
app.use('/appointments', router_2.default);
app.use('/encounters', router_3.default);
app.use('/prescriptions', router_4.default);
app.use('/documents', router_5.default);
app.use('/billing', router_6.default);
app.use('/audit-logs', router_7.default);
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
