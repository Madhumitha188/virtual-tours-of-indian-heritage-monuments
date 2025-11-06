// src/pages/LandingPage.js
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './LandingPage.css';

const LandingPage = () => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [selectedRole, setSelectedRole] = useState('cultural_enthusiast');
    const [activeForm, setActiveForm] = useState('role-selection');
    const [loginForm, setLoginForm] = useState({ email: '', password: '', rememberMe: false });
    const [signupForm, setSignupForm] = useState({ 
        name: '', 
        email: '', 
        password: '', 
        confirmPassword: '', 
        acceptTerms: false 
    });
    const [notification, setNotification] = useState({ message: '', type: '', show: false });
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    const slides = [
        'https://images.unsplash.com/photo-1526481280693-3bfa7568e0f3?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80',
        'https://images.unsplash.com/photo-1585504238212-67b67ef35c38?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80',
        'https://images.unsplash.com/photo-1564507592333-c60657eea523?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80',
        'https://images.unsplash.com/photo-1552832230-c0197dd311b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80'
    ];

    // Background Slideshow
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, 5000);
        return () => clearInterval(interval);
    }, [slides.length]);

    // Check login status on component mount
    useEffect(() => {
        checkLoginStatus();
        
        // Add loading animation to role cards
        const roleCards = document.querySelectorAll('.role-card');
        roleCards.forEach((card, index) => {
            card.style.animationDelay = `${index * 0.1}s`;
        });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const checkLoginStatus = () => {
        const isLoggedIn = localStorage.getItem('isLoggedIn');
        const currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
        const rememberMe = localStorage.getItem('rememberMe');

        if (isLoggedIn === 'true' && currentUser && rememberMe === 'true') {
            redirectToDashboard(currentUser.role);
        }
    };

    // Role Selection Functions
    const selectRole = (role) => {
        setSelectedRole(role);
        showLogin();
    };

    const showRoleSelection = () => {
        setActiveForm('role-selection');
    };

    const showLogin = () => {
        setActiveForm('login');
    };

    const showSignup = () => {
        setActiveForm('signup');
    };

    // Demo account fillers
    const fillDemoLogin = (role) => {
        const emails = {
            'cultural_enthusiast': 'enthusiast@heritageindia.com',
            'content_creator': 'creator@heritageindia.com',
            'tour_guide': 'guide@heritageindia.com',
            'admin': 'admin@heritageindia.com'
        };
        
        setLoginForm({
            email: emails[role],
            password: 'demo123',
            rememberMe: false
        });
        setSelectedRole(role);
    };

    // Form Handlers
    const handleLoginChange = (e) => {
        const { name, value, type, checked } = e.target;
        setLoginForm(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleSignupChange = (e) => {
        const { name, value, type, checked } = e.target;
        setSignupForm(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleLogin = (e) => {
        e.preventDefault();
        
        if (!loginForm.email || !loginForm.password) {
            showNotification('Please fill in all fields', 'error');
            return;
        }
        
        loginUser(loginForm.email, loginForm.password, loginForm.rememberMe);
    };

    const handleSignup = (e) => {
        e.preventDefault();
        
        if (!signupForm.name || !signupForm.email || !signupForm.password || !signupForm.confirmPassword) {
            showNotification('Please fill in all fields', 'error');
            return;
        }
        
        if (signupForm.password !== signupForm.confirmPassword) {
            showNotification('Passwords do not match', 'error');
            return;
        }
        
        if (!signupForm.acceptTerms) {
            showNotification('Please accept the terms and conditions', 'error');
            return;
        }
        
        registerUser(signupForm.name, signupForm.email, signupForm.password, selectedRole);
    };

    // User Authentication Functions
    const loginUser = (email, password, rememberMe) => {
        setIsLoading(true);
        
        setTimeout(() => {
            const user = {
                name: email.split('@')[0].replace('.', ' '),
                email: email,
                role: selectedRole,
                avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(email.split('@')[0])}&background=3498db&color=fff`
            };
            
            localStorage.setItem('currentUser', JSON.stringify(user));
            localStorage.setItem('isLoggedIn', 'true');
            
            if (rememberMe) {
                localStorage.setItem('rememberMe', 'true');
            }
            
            showNotification('Login successful! Redirecting...', 'success');
            
            setTimeout(() => {
                redirectToDashboard(selectedRole);
                setIsLoading(false);
            }, 1000);
        }, 2000);
    };

    const registerUser = (name, email, password, role) => {
        setIsLoading(true);
        
        setTimeout(() => {
            const user = {
                name: name,
                email: email,
                role: role,
                avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=e67e22&color=fff`,
                joinDate: new Date().toISOString()
            };
            
            // Save user data
            const users = JSON.parse(localStorage.getItem('heritageUsers')) || [];
            users.push(user);
            localStorage.setItem('heritageUsers', JSON.stringify(users));
            
            localStorage.setItem('currentUser', JSON.stringify(user));
            localStorage.setItem('isLoggedIn', 'true');
            
            showNotification('Account created successfully! Welcome to Heritage India.', 'success');
            
            setTimeout(() => {
                redirectToDashboard(role);
                setIsLoading(false);
            }, 1500);
        }, 2000);
    };

    const redirectToDashboard = (role) => {
        const rolePaths = {
            'cultural_enthusiast': '/cultural-enthusiast/home',
            'content_creator': '/content-creator/home',
            'tour_guide': '/tour-guide/home',
            'admin': '/admin/home'
        };
        
        navigate(rolePaths[role] || '/cultural-enthusiast/home');
    };

    const formatRoleName = (role) => {
        const roleNames = {
            'cultural_enthusiast': 'Cultural Enthusiast',
            'content_creator': 'Content Creator',
            'tour_guide': 'Tour Guide',
            'admin': 'Administrator'
        };
        return roleNames[role] || role;
    };

    const showNotification = (message, type) => {
        setNotification({ message, type, show: true });
        setTimeout(() => {
            setNotification({ message: '', type: '', show: false });
        }, 5000);
    };

    return (
        <div className="landing-page">
            {/* Background Slideshow */}
            <div className="slideshow">
                {slides.map((slide, index) => (
                    <div
                        key={index}
                        className={`slide ${index === currentSlide ? 'active' : ''}`}
                        style={{ backgroundImage: `url(${slide})` }}
                    ></div>
                ))}
            </div>

            <div className="container">
                {/* Hero Section */}
                <section className="hero">
                    <div className="hero-content">
                        <h1>Discover India's Cultural Heritage</h1>
                        <p>Explore ancient monuments, experience virtual tours, and connect with cultural enthusiasts from around the world</p>
                        <div className="hero-stats">
                            <div className="stat">
                                <span className="stat-number">1000+</span>
                                <span className="stat-label">Heritage Sites</span>
                            </div>
                            <div className="stat">
                                <span className="stat-number">500+</span>
                                <span className="stat-label">Virtual Tours</span>
                            </div>
                            <div className="stat">
                                <span className="stat-number">50K+</span>
                                <span className="stat-label">Community Members</span>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Auth Section */}
                <section className="auth-section">
                    <div className="auth-container">
                        {/* Role Selection */}
                        <div className={`role-selection ${activeForm === 'role-selection' ? 'active' : ''}`} 
                             style={{ display: activeForm === 'role-selection' ? 'block' : 'none' }}>
                            <h2>Join Our Heritage Community</h2>
                            <p>Select your role to get started</p>
                            <div className="role-cards">
                                <div className="role-card" data-role="cultural_enthusiast">
                                    <div className="role-icon">
                                        <i className="fas fa-binoculars"></i>
                                    </div>
                                    <h3>Cultural Enthusiast</h3>
                                    <p>Explore heritage sites and join discussions</p>
                                    <ul>
                                        <li><i className="fas fa-check"></i> Virtual Tours</li>
                                        <li><i className="fas fa-check"></i> Community Access</li>
                                        <li><i className="fas fa-check"></i> Expert Q&A</li>
                                    </ul>
                                    <button className="btn-role" onClick={() => selectRole('cultural_enthusiast')}>Select Role</button>
                                </div>

                                <div className="role-card" data-role="content_creator">
                                    <div className="role-icon">
                                        <i className="fas fa-camera"></i>
                                    </div>
                                    <h3>Content Creator</h3>
                                    <p>Share cultural content and create virtual experiences</p>
                                    <ul>
                                        <li><i className="fas fa-check"></i> Upload Content</li>
                                        <li><i className="fas fa-check"></i> Create Tours</li>
                                        <li><i className="fas fa-check"></i> Multimedia Tools</li>
                                    </ul>
                                    <button className="btn-role" onClick={() => selectRole('content_creator')}>Select Role</button>
                                </div>

                                <div className="role-card" data-role="tour_guide">
                                    <div className="role-icon">
                                        <i className="fas fa-map-marked-alt"></i>
                                    </div>
                                    <h3>Tour Guide</h3>
                                    <p>Share expertise and guide virtual tours</p>
                                    <ul>
                                        <li><i className="fas fa-check"></i> Live Tours</li>
                                        <li><i className="fas fa-check"></i> Expert Tips</li>
                                        <li><i className="fas fa-check"></i> Community Leadership</li>
                                    </ul>
                                    <button className="btn-role" onClick={() => selectRole('tour_guide')}>Select Role</button>
                                </div>

                                <div className="role-card" data-role="admin">
                                    <div className="role-icon">
                                        <i className="fas fa-cogs"></i>
                                    </div>
                                    <h3>Administrator</h3>
                                    <p>Manage platform and moderate content</p>
                                    <ul>
                                        <li><i className="fas fa-check"></i> Full Access</li>
                                        <li><i className="fas fa-check"></i> Content Moderation</li>
                                        <li><i className="fas fa-check"></i> User Management</li>
                                    </ul>
                                    <button className="btn-role" onClick={() => selectRole('admin')}>Select Role</button>
                                </div>
                            </div>
                        </div>

                        {/* Login Form */}
                        <div className={`form-container ${activeForm === 'login' ? 'active' : ''}`}>
                            <div className="form-header">
                                <button className="back-btn" onClick={showRoleSelection}>
                                    <i className="fas fa-arrow-left"></i>
                                </button>
                                <h2>Welcome Back</h2>
                                <p>Sign in to your <span>{formatRoleName(selectedRole)}</span> account</p>
                            </div>
                            <form onSubmit={handleLogin}>
                                <div className="form-group">
                                    <div className="input-icon">
                                        <i className="fas fa-envelope"></i>
                                        <input 
                                            type="email" 
                                            name="email"
                                            value={loginForm.email}
                                            onChange={handleLoginChange}
                                            placeholder="Enter your email" 
                                            required 
                                        />
                                    </div>
                                </div>
                                <div className="form-group">
                                    <div className="input-icon">
                                        <i className="fas fa-lock"></i>
                                        <input 
                                            type="password" 
                                            name="password"
                                            value={loginForm.password}
                                            onChange={handleLoginChange}
                                            placeholder="Enter your password" 
                                            required 
                                        />
                                    </div>
                                </div>
                                <div className="form-options">
                                    <label className="checkbox">
                                        <input 
                                            type="checkbox" 
                                            name="rememberMe"
                                            checked={loginForm.rememberMe}
                                            onChange={handleLoginChange}
                                        />
                                        <span className="checkmark"></span>
                                        Remember me
                                    </label>
                                    <button type="button" className="forgot-password" onClick={() => alert('Password reset feature coming soon!')}>Forgot password?</button>
                                </div>
                                <button type="submit" className="btn-primary" disabled={isLoading}>
                                    {isLoading ? (
                                        <>
                                            <i className="fas fa-spinner fa-spin"></i>
                                            Signing in...
                                        </>
                                    ) : (
                                        <>
                                            <i className="fas fa-sign-in-alt"></i>
                                            Sign In
                                        </>
                                    )}
                                </button>
                            </form>
                            <div className="form-footer">
                                <p>Don't have an account? <button type="button" className="link-button" onClick={showSignup}>Sign up here</button></p>
                            </div>
                            <div className="demo-accounts">
                                <h4>Demo Accounts</h4>
                                <div className="demo-buttons">
                                    <button className="btn-demo" onClick={() => fillDemoLogin('cultural_enthusiast')}>Cultural Enthusiast</button>
                                    <button className="btn-demo" onClick={() => fillDemoLogin('content_creator')}>Content Creator</button>
                                    <button className="btn-demo" onClick={() => fillDemoLogin('tour_guide')}>Tour Guide</button>
                                    <button className="btn-demo" onClick={() => fillDemoLogin('admin')}>Admin</button>
                                </div>
                            </div>
                        </div>

                        {/* Signup Form */}
                        <div className={`form-container ${activeForm === 'signup' ? 'active' : ''}`}>
                            <div className="form-header">
                                <button className="back-btn" onClick={showRoleSelection}>
                                    <i className="fas fa-arrow-left"></i>
                                </button>
                                <h2>Join Heritage India</h2>
                                <p>Create your <span>{formatRoleName(selectedRole)}</span> account</p>
                            </div>
                            <form onSubmit={handleSignup}>
                                <div className="form-group">
                                    <div className="input-icon">
                                        <i className="fas fa-user"></i>
                                        <input 
                                            type="text" 
                                            name="name"
                                            value={signupForm.name}
                                            onChange={handleSignupChange}
                                            placeholder="Full name" 
                                            required 
                                        />
                                    </div>
                                </div>
                                <div className="form-group">
                                    <div className="input-icon">
                                        <i className="fas fa-envelope"></i>
                                        <input 
                                            type="email" 
                                            name="email"
                                            value={signupForm.email}
                                            onChange={handleSignupChange}
                                            placeholder="Email address" 
                                            required 
                                        />
                                    </div>
                                </div>
                                <div className="form-group">
                                    <div className="input-icon">
                                        <i className="fas fa-lock"></i>
                                        <input 
                                            type="password" 
                                            name="password"
                                            value={signupForm.password}
                                            onChange={handleSignupChange}
                                            placeholder="Create password" 
                                            required 
                                        />
                                    </div>
                                </div>
                                <div className="form-group">
                                    <div className="input-icon">
                                        <i className="fas fa-lock"></i>
                                        <input 
                                            type="password" 
                                            name="confirmPassword"
                                            value={signupForm.confirmPassword}
                                            onChange={handleSignupChange}
                                            placeholder="Confirm password" 
                                            required 
                                        />
                                    </div>
                                </div>
                                <div className="form-options">
                                    <label className="checkbox">
                                        <input 
                                            type="checkbox" 
                                            name="acceptTerms"
                                            checked={signupForm.acceptTerms}
                                            onChange={handleSignupChange}
                                            required 
                                        />
                                        <span className="checkmark"></span>
                                        I agree to the <button type="button" className="link-button" onClick={() => alert('Terms of Service')}>Terms of Service</button> and <button type="button" className="link-button" onClick={() => alert('Privacy Policy')}>Privacy Policy</button>
                                    </label>
                                </div>
                                <button type="submit" className="btn-primary" disabled={isLoading}>
                                    {isLoading ? (
                                        <>
                                            <i className="fas fa-spinner fa-spin"></i>
                                            Creating Account...
                                        </>
                                    ) : (
                                        <>
                                            <i className="fas fa-user-plus"></i>
                                            Create Account
                                        </>
                                    )}
                                </button>
                            </form>
                            <div className="form-footer">
                                <p>Already have an account? <button type="button" className="link-button" onClick={showLogin}>Sign in here</button></p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Features Section */}
                <section className="features-section" id="features">
                    <h2>Why Join Heritage India?</h2>
                    <div className="features-grid">
                        <div className="feature-card">
                            <div className="feature-icon">
                                <i className="fas fa-vr-cardboard"></i>
                            </div>
                            <h3>Immersive Virtual Tours</h3>
                            <p>Experience 360° virtual tours of India's most famous heritage sites from the comfort of your home</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">
                                <i className="fas fa-users"></i>
                            </div>
                            <h3>Expert Community</h3>
                            <p>Connect with archaeologists, historians, and cultural experts from around the world</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">
                                <i className="fas fa-photo-video"></i>
                            </div>
                            <h3>Rich Multimedia</h3>
                            <p>Access high-quality images, videos, and interactive content about Indian heritage</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">
                                <i className="fas fa-graduation-cap"></i>
                            </div>
                            <h3>Educational Resources</h3>
                            <p>Learn about history, architecture, and cultural significance through curated content</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">
                                <i className="fas fa-map-marked-alt"></i>
                            </div>
                            <h3>Travel Planning</h3>
                            <p>Plan your actual visits with detailed information, maps, and expert recommendations</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">
                                <i className="fas fa-mobile-alt"></i>
                            </div>
                            <h3>Mobile Experience</h3>
                            <p>Access all features on your mobile device with our responsive design</p>
                        </div>
                    </div>
                </section>

                {/* Footer */}
                <footer className="main-footer">
                    <div className="footer-content">
                        <div className="footer-section">
                            <h3>Heritage India</h3>
                            <p>Preserving and promoting India's rich cultural heritage through technology and community.</p>
                        </div>
                        <div className="footer-section">
                            <h4>Quick Links</h4>
                            <button type="button" className="footer-link">About Us</button>
                            <button type="button" className="footer-link">Features</button>
                            <button type="button" className="footer-link">Contact</button>
                            <button type="button" className="footer-link">Privacy Policy</button>
                        </div>
                        <div className="footer-section">
                            <h4>Contact Info</h4>
                            <p><i className="fas fa-envelope"></i> info@heritageindia.com</p>
                            <p><i className="fas fa-phone"></i> +91 98765 43210</p>
                            <p><i className="fas fa-map-marker-alt"></i> New Delhi, India</p>
                        </div>
                    </div>
                    <div className="footer-bottom">
                        <p>&copy; 2024 Heritage India. All rights reserved.</p>
                    </div>
                </footer>
            </div>

            {/* Notification */}
            {notification.show && (
                <div className={`notification ${notification.type}`}>
                    <span>{notification.message}</span>
                    <button onClick={() => setNotification({ message: '', type: '', show: false })}>&times;</button>
                </div>
            )}
        </div>
    );
};

export default LandingPage;