
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AdminSidebar from '../components/AdminSidebar';
import { LayoutDashboard } from 'lucide-react';
import './AdminDashboard.css';

import {
    LogOut,
    Mountain,
    PlusCircle,
    Users,
    CalendarDays
} from 'lucide-react';

import './AdminDashboard.css';
function AdminDashboard() {

    const navigate = useNavigate();
    const { logout, user } = useAuth();

    const handleLogout = () => {
        logout();
        navigate('/login', { replace: true });
    };

    return (
        <div className="admin-dashboard">

            <AdminSidebar onLogout={handleLogout} />

            <main className="admin-main">

                <header className="admin-topbar">
                    <div>
                        <h2>Admin Dashboard</h2>
                        <p>Welcome back, {user?.fullName || 'Admin'}!</p>
                    </div>

                    <div className="admin-profile">
                        <LayoutDashboard size={20} />
                        <span>Administrator</span>
                    </div>
                </header>

                <section className="dashboard-welcome">
                    <h1>Welcome to ExploreWithUs Admin Panel!</h1>
                    <p>
                        Manage your treks, users, bookings and contact messages
                        from one place.
                    </p>
                </section>

                <section className="dashboard-overview">
                    <h2>Quick Overview</h2>

                    <div className="overview-grid">

                        <div className="overview-card">
                            <h3>Manage Treks</h3>
                            <p>Add and update trekking destinations.</p>
                            <button onClick={() => navigate('/manage-treks')}>
                                View Treks
                            </button>
                        </div>

                        <div className="overview-card">
                            <h3>Manage Users</h3>
                            <p>View and manage registered users.</p>
                            <button onClick={() => navigate('/manage-users')}>
                                View Users
                            </button>
                        </div>

                        <div className="overview-card">
                            <h3>Manage Bookings</h3>
                            <p>Track all trek reservations.</p>
                            <button onClick={() => navigate('/manage-bookings')}>
                                View Bookings
                            </button>
                        </div>

                        <div className="overview-card">
                            <h3>Contact Messages</h3>
                            <p>Read messages submitted by visitors.</p>
                            <button onClick={() => navigate('/contact-messages')}>
                                View Messages
                            </button>
                        </div>

                    </div>
                </section>

            </main>
        </div>
    );
}

export default AdminDashboard;
