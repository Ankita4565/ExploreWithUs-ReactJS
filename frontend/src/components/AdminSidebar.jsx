
import React from 'react';
import { NavLink } from 'react-router-dom';

import {
    LayoutDashboard,
    Mountain,
    Users,
    CalendarDays,
    MessageSquare,
    LogOut
} from 'lucide-react';

import './AdminSidebar.css';

const AdminSidebar = ({ onLogout }) => {

    return (
        <aside className="admin-sidebar">

            <div className="sidebar-brand">
                <Mountain size={30} />
                <h2>ExploreWithUs</h2>
            </div>

            <p className="sidebar-label">MAIN MENU</p>

            <nav className="sidebar-nav">

                <NavLink to="/admin-dashboard">
                    <LayoutDashboard size={19} />
                    Dashboard
                </NavLink>

                <NavLink to="/manage-treks">
                    <Mountain size={19} />
                    Manage Treks
                </NavLink>

                <NavLink to="/manage-users">
                    <Users size={19} />
                    Manage Users
                </NavLink>

                <NavLink to="/manage-bookings">
                    <CalendarDays size={19} />
                    Manage Bookings
                </NavLink>

                <NavLink to="/contact-messages">
                    <MessageSquare size={19} />
                    Contact Messages
                </NavLink>

            </nav>

            <button className="sidebar-logout" onClick={onLogout}>
                <LogOut size={19} />
                Logout
            </button>

        </aside>
    );
};

export default AdminSidebar;
