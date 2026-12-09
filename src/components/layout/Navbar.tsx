import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Accessibility,
  Award,
  BookOpen,
  Calendar,
  ChevronDown,
  GitCompare,
  GraduationCap,
  Heart,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquareHeart,
  Moon,
  Search,
  Settings,
  Shield,
  ShoppingCart,
  Sun,
  X,
} from 'lucide-react';
import { useAccessibility } from '../../context/AccessibilityContext';
import { useApp } from '../../context/AppContext';

export const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const {
    courses,
    categories,
    currentUser,
    isAuthenticated,
    cart,
    wishlist,
    certificates,
    logout,
  } = useApp();
  const { settings, toggleDarkLightMode, toggleDrawer } = useAccessibility();

  const [query, setQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [catMenuOpen, setCatMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const searchInputRef = useRef<HTMLInputElement>(null);
  const catMenuRef = useRef<HTMLDivElement>(null);
  const userMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        e.preventDefault();
        searchInputRef.current?.focus();
      } else if (e.key === 'Escape') {
        setCatMenuOpen(false);
        setUserMenuOpen(false);
        setSearchFocused(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (catMenuRef.current && !catMenuRef.current.contains(e.target as Node)) {
        setCatMenuOpen(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const searchMatches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return courses
      .filter(
        (c) =>
          c.title.toLowerCase().includes(q) ||
          c.category.toLowerCase().includes(q) ||
          c.instructor.name.toLowerCase().includes(q) ||
          c.sections.some((s) => s.lessons.some((l) => l.title.toLowerCase().includes(q)))
      )
      .slice(0, 6);
  }, [courses, query]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchFocused(false);
    navigate(`/courses${query.trim() ? `?q=${encodeURIComponent(query.trim())}` : ''}`);
  };

  const isLightMode = settings.theme === 'light';

  return (
    <header className="navbar-wrap no-print">
      <div className="container navbar">
        <button
          type="button"
          className="icon-btn mobile-only"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
        >
          {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <Link to="/" className="brand-logo" aria-label="LearnAble Home">
          <span className="brand-mark" aria-hidden="true">
            L
          </span>
          <span>LearnAble</span>
        </Link>

        {/* Categories Dropdown */}
        <div ref={catMenuRef} style={{ position: 'relative' }} className="desktop-only">
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            aria-expanded={catMenuOpen}
            aria-haspopup="menu"
            onClick={() => setCatMenuOpen((prev) => !prev)}
          >
            Categories
            <ChevronDown size={15} aria-hidden="true" />
          </button>
          {catMenuOpen && (
            <div
              className="dropdown-panel"
              role="menu"
              aria-label="Course Categories"
              style={{ maxHeight: 380, overflowY: 'auto' }}
            >
              <Link
                to="/courses"
                role="menuitem"
                className="nav-link-item"
                style={{ width: '100%', justifyContent: 'space-between' }}
                onClick={() => setCatMenuOpen(false)}
              >
                <span>All Courses</span>
                <span className="badge badge-neutral">{courses.length}</span>
              </Link>
              {categories.map((category) => (
                <Link
                  key={category}
                  to={`/courses?category=${encodeURIComponent(category)}`}
                  role="menuitem"
                  className="nav-link-item"
                  style={{ width: '100%' }}
                  onClick={() => setCatMenuOpen(false)}
                >
                  {category}
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Live Search */}
        <form
          onSubmit={handleSearchSubmit}
          className="nav-search-form desktop-only"
          role="search"
          aria-label="Search courses and lessons"
        >
          <Search size={17} className="nav-search-icon" aria-hidden="true" />
          <input
            ref={searchInputRef}
            type="search"
            className="nav-search-input"
            placeholder="Search courses, YouTube lessons... (press /)"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSearchFocused(true);
            }}
            onFocus={() => setSearchFocused(true)}
            onBlur={() => {
              window.setTimeout(() => setSearchFocused(false), 180);
            }}
            aria-label="Search courses and lessons"
          />
          {searchFocused && searchMatches.length > 0 && (
            <div className="nav-search-dropdown" role="listbox" aria-label="Course search suggestions">
              {searchMatches.map((course) => (
                <div
                  key={course.id}
                  role="option"
                  aria-selected={false}
                  tabIndex={0}
                  className="nav-search-item"
                  onMouseDown={() => {
                    setSearchFocused(false);
                    navigate(`/course/${course.slug}`);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      setSearchFocused(false);
                      navigate(`/course/${course.slug}`);
                    }
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.86rem' }}>{course.title}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      {course.category} • {course.instructor.name}
                    </div>
                  </div>
                  <span className="badge badge-neutral">
                    {course.isFree || course.price === 0 ? 'Free' : `₹${course.price}`}
                  </span>
                </div>
              ))}
            </div>
          )}
        </form>

        {/* Primary Desktop Links */}
        <nav className="nav-links desktop-only" aria-label="Main navigation">
          <NavLink to="/" end className="nav-link-item">
            Home
          </NavLink>
          <NavLink to="/courses" className="nav-link-item">
            Explore Courses
          </NavLink>
          <NavLink to="/my-learning" className="nav-link-item">
            My Learning
          </NavLink>
          <NavLink to="/pricing" className="nav-link-item">
            Plans
          </NavLink>
          <NavLink to="/feedback" className="nav-link-item">
            Feedback
          </NavLink>
        </nav>

        {/* Utility Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', marginLeft: 'auto' }}>
          <button
            type="button"
            className="btn btn-outline-brand btn-sm"
            onClick={toggleDrawer}
            aria-label="Open Accessibility Settings Suite (Alt + A)"
            title="Accessibility Centre (Alt + A)"
          >
            <Accessibility size={16} aria-hidden="true" />
            <span className="desktop-only">Accessibility</span>
          </button>

          <button
            type="button"
            className="icon-btn"
            onClick={toggleDarkLightMode}
            aria-label={isLightMode ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
            title={isLightMode ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
          >
            {isLightMode ? <Moon size={19} /> : <Sun size={19} />}
          </button>

          <Link
            to="/my-learning?tab=wishlist"
            className="icon-btn"
            aria-label={`Wishlist (${wishlist.length} saved courses)`}
            title="Wishlist"
          >
            <Heart size={19} />
            {wishlist.length > 0 && <span className="count-pill">{wishlist.length}</span>}
          </Link>

          <Link
            to="/cart"
            className="icon-btn"
            aria-label={`Shopping Cart (${cart.length} courses)`}
            title="Shopping Cart"
          >
            <ShoppingCart size={19} />
            {cart.length > 0 && <span className="count-pill">{cart.length}</span>}
          </Link>

          {!isAuthenticated || !currentUser ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <Link to="/auth" className="btn btn-secondary btn-sm">
                Login
              </Link>
              <Link to="/auth?mode=signup" className="btn btn-primary btn-sm desktop-only">
                Sign Up
              </Link>
            </div>
          ) : (
            <div ref={userMenuRef} style={{ position: 'relative' }}>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                style={{
                  padding: '0.22rem 0.5rem',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: '999px',
                }}
                aria-expanded={userMenuOpen}
                aria-haspopup="menu"
                aria-label={`Account menu for ${currentUser.name}`}
                onClick={() => setUserMenuOpen((prev) => !prev)}
              >
                <span
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: '50%',
                    background: 'var(--brand-gradient)',
                    color: '#ffffff',
                    fontSize: '0.78rem',
                    fontWeight: 800,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {currentUser.avatarInitials}
                </span>
                <span className="desktop-only" style={{ fontSize: '0.84rem' }}>
                  {currentUser.name.split(' ')[0]}
                </span>
                <ChevronDown size={14} aria-hidden="true" />
              </button>

              {userMenuOpen && (
                <div className="dropdown-panel dropdown-panel-right" role="menu" aria-label="Account Menu">
                  <div style={{ padding: '0.65rem 0.75rem', borderBottom: '1px solid var(--border-subtle)' }}>
                    <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>{currentUser.name}</div>
                    <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>{currentUser.email}</div>
                    <span className="badge badge-brand" style={{ marginTop: '0.35rem', textTransform: 'capitalize' }}>
                      {currentUser.roleType}
                    </span>
                  </div>

                  <Link to="/dashboard" role="menuitem" className="nav-link-item" style={{ width: '100%' }} onClick={() => setUserMenuOpen(false)}>
                    <LayoutDashboard size={15} aria-hidden="true" /> My Dashboard
                  </Link>
                  <Link to="/my-learning" role="menuitem" className="nav-link-item" style={{ width: '100%' }} onClick={() => setUserMenuOpen(false)}>
                    <BookOpen size={15} aria-hidden="true" /> My Courses
                  </Link>
                  <Link to="/certificates" role="menuitem" className="nav-link-item" style={{ width: '100%' }} onClick={() => setUserMenuOpen(false)}>
                    <Award size={15} aria-hidden="true" /> My Certificates ({certificates.length})
                  </Link>
                  <Link to="/my-learning?tab=wishlist" role="menuitem" className="nav-link-item" style={{ width: '100%' }} onClick={() => setUserMenuOpen(false)}>
                    <Heart size={15} aria-hidden="true" /> My Wishlist ({wishlist.length})
                  </Link>
                  <Link to="/planner" role="menuitem" className="nav-link-item" style={{ width: '100%' }} onClick={() => setUserMenuOpen(false)}>
                    <Calendar size={15} aria-hidden="true" /> Study Planner
                  </Link>
                  <Link to="/paths" role="menuitem" className="nav-link-item" style={{ width: '100%' }} onClick={() => setUserMenuOpen(false)}>
                    <GraduationCap size={15} aria-hidden="true" /> Learning Paths
                  </Link>
                  <Link to="/compare" role="menuitem" className="nav-link-item" style={{ width: '100%' }} onClick={() => setUserMenuOpen(false)}>
                    <GitCompare size={15} aria-hidden="true" /> Compare Courses
                  </Link>
                  <Link to="/profile" role="menuitem" className="nav-link-item" style={{ width: '100%' }} onClick={() => setUserMenuOpen(false)}>
                    <Settings size={15} aria-hidden="true" /> Settings &amp; Profile
                  </Link>

                  <div style={{ borderTop: '1px solid var(--border-subtle)', marginTop: '0.35rem', paddingTop: '0.35rem' }}>
                    {(currentUser.roleType === 'instructor' || currentUser.roleType === 'admin') && (
                      <Link to="/instructor" role="menuitem" className="nav-link-item" style={{ width: '100%' }} onClick={() => setUserMenuOpen(false)}>
                        <BookOpen size={15} aria-hidden="true" /> Instructor Studio
                      </Link>
                    )}
                    {currentUser.roleType === 'admin' && (
                      <Link to="/admin" role="menuitem" className="nav-link-item" style={{ width: '100%' }} onClick={() => setUserMenuOpen(false)}>
                        <Shield size={15} aria-hidden="true" /> Admin Console
                      </Link>
                    )}
                    <Link to="/auth" role="menuitem" className="nav-link-item" style={{ width: '100%' }} onClick={() => setUserMenuOpen(false)}>
                      Switch Account / Demo Roles
                    </Link>
                    <button
                      type="button"
                      role="menuitem"
                      className="nav-link-item"
                      style={{
                        width: '100%',
                        background: 'transparent',
                        border: 'none',
                        cursor: 'pointer',
                        color: 'var(--text-danger)',
                      }}
                      onClick={() => {
                        setUserMenuOpen(false);
                        logout();
                        navigate('/auth');
                      }}
                    >
                      <LogOut size={15} aria-hidden="true" /> Logout
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div
          style={{
            borderTop: '1px solid var(--border-subtle)',
            padding: '1rem 1.5rem 1.25rem',
            background: 'var(--bg-elevated)',
          }}
        >
          <form onSubmit={handleSearchSubmit} style={{ marginBottom: '0.9rem' }}>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <input
                type="search"
                className="field-input"
                placeholder="Search courses or lessons..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Mobile course search"
              />
              <button type="submit" className="btn btn-primary btn-sm">
                Search
              </button>
            </div>
          </form>
          <nav style={{ display: 'grid', gap: '0.35rem' }} aria-label="Mobile menu">
            <Link to="/" className="nav-link-item" onClick={() => setMobileMenuOpen(false)}>Home</Link>
            <Link to="/courses" className="nav-link-item" onClick={() => setMobileMenuOpen(false)}>Explore Courses</Link>
            <Link to="/dashboard" className="nav-link-item" onClick={() => setMobileMenuOpen(false)}>Student Dashboard</Link>
            <Link to="/my-learning" className="nav-link-item" onClick={() => setMobileMenuOpen(false)}>My Learning</Link>
            <Link to="/pricing" className="nav-link-item" onClick={() => setMobileMenuOpen(false)}>Subscription Plans</Link>
            <Link to="/certificates" className="nav-link-item" onClick={() => setMobileMenuOpen(false)}>Certificates</Link>
            <Link to="/planner" className="nav-link-item" onClick={() => setMobileMenuOpen(false)}>Study Planner</Link>
            <Link to="/paths" className="nav-link-item" onClick={() => setMobileMenuOpen(false)}>Learning Paths</Link>
            <Link to="/compare" className="nav-link-item" onClick={() => setMobileMenuOpen(false)}>Compare Courses</Link>
            <Link to="/feedback" className="nav-link-item" onClick={() => setMobileMenuOpen(false)}>
              <MessageSquareHeart size={15} aria-hidden="true" /> Feedback &amp; Issues
            </Link>
            <Link to="/accessibility" className="nav-link-item" onClick={() => setMobileMenuOpen(false)}>Accessibility Centre</Link>
            <Link to="/auth" className="nav-link-item" onClick={() => setMobileMenuOpen(false)}>Login / Sign Up</Link>
          </nav>
        </div>
      )}
    </header>
  );
};
