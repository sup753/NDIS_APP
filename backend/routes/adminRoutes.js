const express = require('express');
const router = express.Router();
const { getAllUsers, getAllDocuments, getAllApplications, updateApplicationStatus, getStats } = require('../controllers/adminController');
const { authenticateToken, authorizeRole } = require('../middleware/auth');

// All admin routes are protected by authenticateToken and authorizeRole('admin')
router.use(authenticateToken);
router.use(authorizeRole(['admin']));

router.get('/users', getAllUsers);
router.get('/documents', getAllDocuments);
router.get('/applications', getAllApplications);
router.put('/applications/:id/status', updateApplicationStatus);
router.get('/stats', getStats);

module.exports = router;
