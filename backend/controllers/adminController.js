const db = require('../models/db');

const getAllUsers = async (req, res) => {
    try {
        const [users] = await db.query('SELECT id, full_name, email, phone, role, created_at FROM users');
        res.json(users);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error fetching users.' });
    }
};

const getAllDocuments = async (req, res) => {
    try {
        const [documents] = await db.query(`
            SELECT d.*, u.full_name, u.email 
            FROM documents d 
            JOIN users u ON d.user_id = u.id 
            ORDER BY upload_date DESC
        `);
        res.json(documents);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error fetching documents.' });
    }
};

const getAllApplications = async (req, res) => {
    try {
        const [applications] = await db.query(`
            SELECT a.*, u.full_name, u.email 
            FROM applications a 
            JOIN users u ON a.user_id = u.id 
            ORDER BY submission_date DESC
        `);
        res.json(applications);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error fetching applications.' });
    }
};

const updateApplicationStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body; // 'approved' or 'rejected'
        
        await db.query('UPDATE applications SET application_status = ? WHERE id = ?', [status, id]);
        res.json({ message: `Application status updated to ${status}.` });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error updating application status.' });
    }
};

const getStats = async (req, res) => {
    try {
        const [users] = await db.query('SELECT COUNT(*) as total FROM users WHERE role="user"');
        const [docs] = await db.query('SELECT COUNT(*) as total FROM documents');
        const [appsPending] = await db.query('SELECT COUNT(*) as total FROM applications WHERE application_status="pending"');
        const [appsApproved] = await db.query('SELECT COUNT(*) as total FROM applications WHERE application_status="approved"');
        
        res.json({
            totalUsers: users[0].total,
            totalDocuments: docs[0].total,
            pendingApplications: appsPending[0].total,
            approvedApplications: appsApproved[0].total
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error fetching stats.' });
    }
};

module.exports = { getAllUsers, getAllDocuments, getAllApplications, updateApplicationStatus, getStats };
