const express = require('express');
const router = express.Router();
const { uploadDocument, getMyDocuments, applyForCertificate, getMyApplications } = require('../controllers/documentController');
const { authenticateToken } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.post('/upload', authenticateToken, upload.single('document'), uploadDocument);
router.get('/', authenticateToken, getMyDocuments);
router.post('/apply', authenticateToken, applyForCertificate);
router.get('/applications', authenticateToken, getMyApplications);

module.exports = router;
