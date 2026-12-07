
import React, { useState, useEffect, useRef } from 'react';
import { Link } from "react-router-dom";
import "./Navbar.css";
import { Mountain, UserRound, LogOut } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {

    const { user, logout } = useAuth();

    const [showProfile, setShowProfile] = useState(false);

    const profileRef = useRef(null);

    // Close dropdown when clicking outside
    useEffect(() => {

        const handleOutsideClick = (event) => {

            if (
                profileRef.current &&
                !profileRef.current.contains(event.target)
            ) {
                setShowProfile(false);
            }

        };

        document.addEventListener("mousedown", handleOutsideClick);

        return () => {
            document.removeEventListener("mousedown", handleOutsideClick);
        };

    }, []);

    // Logout handler
    const handleLogout = () => {
        setShowProfile(false);
        logout();
    };

    return (
        <header className='navbar-wrapper'>

            <nav className='navbar'>

                {/* Logo */}
                <Link to="/" className="navbar-logo">
                    <Mountain className="logo-icon" />
                    <span>ExplorewithUs</span>
                </Link>

                {/* Navigation Links */}
                <div className='navbar-links'>

                    <Link to="/treks">Treks</Link>

                    <Link to="/community">Community</Link>

                    <Link to="/about">About Us</Link>

                    <Link to="/contact">Contact</Link>

                    {user && (
                        <Link to="/my-bookings">
                            My Bookings
                        </Link>
                    )}

                    {/* Profile Menu */}
                    {user ? (

                        <div className="profile-menu" ref={profileRef}>

                            <button
                                className="profile-icon-btn"
                                onClick={() => setShowProfile(!showProfile)}
                                aria-label="Open profile menu"
                                aria-expanded={showProfile}
                            >
                                <UserRound size={23} />
                            </button>

                            {/* Profile Dropdown */}
                            {showProfile && (

                                <div className="profile-dropdown">

                                    <h3>{user.fullName}</h3>

                                    <p>{user.email}</p>

                                    <p>{user.phone}</p>

                                    <hr />

                                    <button
                                        className="dropdown-logout"
                                        onClick={handleLogout}
                                    >
                                        <LogOut size={17} />
                                        Logout
                                    </button>

                                </div>

                            )}

                        </div>

                    ) : (

                        <>
                            <Link to="/login">Login</Link>

                            <Link
                                to="/register"
                                className="register-link"
                            >
                                Register
                            </Link>
                        </>

                    )}

                </div>

            </nav>

        </header>
    );
};

export default Navbar;
