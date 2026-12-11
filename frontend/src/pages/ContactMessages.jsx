
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AdminSidebar from '../components/AdminSidebar';
import './ContactMessages.css';

function ContactMessages() {
    const navigate = useNavigate();
    const { logout } = useAuth();

    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // Fetch all contact messages
    const fetchMessages = async () => {
        try {
            const token = localStorage.getItem('trekvista-token');

            const response = await fetch(
                'http://localhost:5000/api/contact',
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Failed to fetch messages');
            }

            setMessages(data);

        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMessages();
    }, []);

    // Mark message as read
    const markAsRead = async (id) => {
        try {
            const token = localStorage.getItem('trekvista-token');

            const response = await fetch(
                `http://localhost:5000/api/contact/${id}/read`,
                {
                    method: 'PATCH',
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message);
            }

            setMessages(prev =>
                prev.map(msg =>
                    msg._id === id
                        ? { ...msg, isRead: true }
                        : msg
                )
            );

        } catch (error) {
            alert(error.message);
        }
    };

    // Delete message
    const deleteMessage = async (id) => {

        const confirmDelete = window.confirm(
            'Are you sure you want to delete this message?'
        );

        if (!confirmDelete) return;

        try {
            const token = localStorage.getItem('trekvista-token');

            const response = await fetch(
                `http://localhost:5000/api/contact/${id}`,
                {
                    method: 'DELETE',
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message);
            }

            setMessages(prev =>
                prev.filter(msg => msg._id !== id)
            );

        } catch (error) {
            alert(error.message);
        }
    };

    if (loading) {
        return <h2>Loading messages...</h2>;
    }

    if (error) {
        return <p>Error: {error}</p>;
    }

    return (
        <div className="admin-dashboard">

            <AdminSidebar
                onLogout={() => {
                    logout();
                    navigate('/login', { replace: true });
                }}
            />

            <main className="admin-main">

                <div className="contact-messages-page">

                    <h1>Contact Messages</h1>

                    <p>Total Messages: {messages.length}</p>

                    {messages.length === 0 ? (

                        <p>No contact messages found.</p>

                    ) : (

                        messages.map(msg => (

                            <div className="message-card" key={msg._id}>

                                <h3>{msg.subject}</h3>

                                <p><strong>Name:</strong> {msg.name}</p>

                                <p><strong>Email:</strong> {msg.email}</p>

                                <p><strong>Phone:</strong> {msg.phone || 'N/A'}</p>

                                <p><strong>Message:</strong> {msg.message}</p>

                                <p>
                                    <strong>Status:</strong>{' '}
                                    {msg.isRead ? 'Read' : 'Unread'}
                                </p>

                                {!msg.isRead && (
                                    <button onClick={() => markAsRead(msg._id)}>
                                        Mark as Read
                                    </button>
                                )}

                                <button onClick={() => deleteMessage(msg._id)}>
                                    Delete
                                </button>

                            </div>

                        ))

                    )}

                </div>

            </main>

        </div>
    );
}

export default ContactMessages;
