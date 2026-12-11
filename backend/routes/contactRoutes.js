
const express = require('express');
const router = express.Router();

const Contact = require('../models/Contact');
const { protect, adminOnly } = require('../middleware/authMiddleware');

// Submit Contact Message - Public API
router.post('/', async (req, res) => {
    try {
        const { name, email, phone, subject, message } = req.body;

        if (!name || !email || !subject || !message) {
            return res.status(400).json({
                message: 'Please fill all required fields'
            });
        }

        const newContact = new Contact({
            name,
            email,
            phone,
            subject,
            message
        });

        await newContact.save();

        res.status(201).json({
            message: 'Your message has been sent successfully!'
        });

    } catch (error) {
        console.error('Contact Error:', error);

        res.status(500).json({
            message: 'Failed to send message'
        });
    }
});

// Get All Contact Messages - Admin Only
router.get('/', protect, adminOnly, async (req, res) => {
    try {
        const messages = await Contact.find().sort({ createdAt: -1 });

        res.status(200).json(messages);

    } catch (error) {
        res.status(500).json({
            message: 'Failed to fetch contact messages'
        });
    }
});

// Mark Message as Read - Admin Only
router.patch('/:id/read', protect, adminOnly, async (req, res) => {
    try {
        const message = await Contact.findByIdAndUpdate(
            req.params.id,
            { isRead: true },
            { new: true }
        );

        if (!message) {
            return res.status(404).json({
                message: 'Message not found'
            });
        }

        res.status(200).json({
            message: 'Message marked as read',
            contact: message
        });

    } catch (error) {
        res.status(500).json({
            message: 'Failed to update message'
        });
    }
});

// Delete Message - Admin Only
router.delete('/:id', protect, adminOnly, async (req, res) => {
    try {
        const message = await Contact.findByIdAndDelete(req.params.id);

        if (!message) {
            return res.status(404).json({
                message: 'Message not found'
            });
        }

        res.status(200).json({
            message: 'Message deleted successfully'
        });

    } catch (error) {
        res.status(500).json({
            message: 'Failed to delete message'
        });
    }
});

module.exports = router;
