const db = require('../models/db');

const uploadDocument = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'No file uploaded.' });
        }
        
        const { document_type } = req.body;
        const user_id = req.user.id;
        const file_path = `/uploads/${req.file.filename}`;

        await db.query(
            'INSERT INTO documents (user_id, document_type, file_path) VALUES (?, ?, ?)',
            [user_id, document_type, file_path]
        );

        res.status(201).json({ message: 'Document uploaded successfully.', file_path });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error during file upload.' });
    }
};

const getMyDocuments = async (req, res) => {
    try {
        const user_id = req.user.id;
        const [documents] = await db.query('SELECT * FROM documents WHERE user_id = ? ORDER BY upload_date DESC', [user_id]);
        res.json(documents);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error fetching documents.' });
    }
};

const applyForCertificate = async (req, res) => {
    try {
        const { document_type } = req.body;
        const user_id = req.user.id;

        await db.query(
            'INSERT INTO applications (user_id, document_type) VALUES (?, ?)',
            [user_id, document_type]
        );

        res.status(201).json({ message: 'Application submitted successfully.' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error submitting application.' });
    }
};

const getMyApplications = async (req, res) => {
    try {
        const user_id = req.user.id;
        const [applications] = await db.query('SELECT * FROM applications WHERE user_id = ? ORDER BY submission_date DESC', [user_id]);
        res.json(applications);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error fetching applications.' });
    }
};

module.exports = { uploadDocument, getMyDocuments, applyForCertificate, getMyApplications };
