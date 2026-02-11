import { useState } from 'react';
import './Header.scss';
import { NavLink, useNavigate } from 'react-router-dom';
import logo from '../../imgs/logo.png';
import { useBetween } from 'use-between';
import { useSelector } from 'react-redux';
import { Dropdown } from 'react-bootstrap';
import axios from 'axios';

const Header = ({ onNavClick }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const state = useSelector((state) => state.data);
  const { userDetails, setUserDetails, setLoading, setNotifications, setnewNotifications, serverUrl } =
    useBetween(state.useShareState);

  const id = userDetails?.id || '1';
  const navigate = useNavigate();

  const navItems = [
    { id: 1, label: 'home' },
    { id: 2, label: 'about' },
    { id: 3, label: 'contact' },
    { id: 3, label: 'calendar' },
  ];

  const handelLogOut = () => {
    setLoading(true);
    setTimeout(() => {
      setUserDetails({
        id: '',
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        img: '',
        courses: [],
        notifications: [],
        newNotifications: [],
      });
      setNotifications([]);
      setnewNotifications([]);
      localStorage.removeItem('userID');
      navigate('/');
      setLoading(false);
    }, 1500);
  };

  // const handleNotification = async () => {

  // };

  return (
    <header className="Header">
      <div className="container">
        <div className="header-inner">

          {/* Logo */}
          <div className="logo-container">
            <button
              className="logo-btn"
              onClick={() => onNavClick && onNavClick('home')}
              style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer' }}
            >
              <img src={logo} alt="Logo" className="logo" />
            </button>
          </div>

          <div className="nav_noti">

            {/* Notifications */}
            {id !== '' && (
              <div className="notifications">
                <Dropdown align="end">
                  <Dropdown.Toggle
                    as="div"
                    className="no-arrow cursor-pointer"

                  >
                    <i className="fa-solid fa-bell"></i>
                  </Dropdown.Toggle>

                  <Dropdown.Menu className="NotiContainer">

                  </Dropdown.Menu>
                </Dropdown>
              </div>
            )}

            {/* Navigation */}
            <nav className={`nav-menu ${menuOpen ? 'open' : ''}`}>
              <ul>
                {navItems.map((item) => (
                  <li key={item.id}>
                    <button
                      className="nav-btn"
                      onClick={() => {
                        setMenuOpen(false);
                        if (item.label == 'calendar' && id == '') {
                          return
                        }
                        if (item.label === 'calendar') {
                          navigate('/calendar');
                          return;
                        }
                        if (item.label === "home") {


                          navigate("/", { state: { scrollTo: "home" } });
                        } else {


                          navigate("/", { state: { scrollTo: item.label } });
                        }
                      }}
                    >
                      {item.label.charAt(0).toUpperCase() + item.label.slice(1)}
                    </button>
                  </li>
                ))}

                <li>
                  {id === '' ? (
                    <NavLink className="btn-login" to="login" onClick={() => setMenuOpen(false)}>
                      Login
                    </NavLink>
                  ) : (
                    <Dropdown align="end">
                      <Dropdown.Toggle as="div" className="me-dropdown cursor-pointer">
                        Me
                      </Dropdown.Toggle>
                      <Dropdown.Menu>
                        <Dropdown.Item as={NavLink} to="profile">
                          My Details & Family
                        </Dropdown.Item>
                        <Dropdown.Item as={NavLink} to="messages">
                          Messages
                        </Dropdown.Item>
                        <Dropdown.Item as={NavLink} to="edit-profile">
                          Edit Profile
                        </Dropdown.Item>
                        <Dropdown.Divider />
                        <Dropdown.Item as="button" onClick={handelLogOut}>
                          Log Out
                        </Dropdown.Item>
                      </Dropdown.Menu>
                    </Dropdown>
                  )}
                </li>
              </ul>
            </nav>

            {/* Mobile Menu Toggle */}
            <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" strokeWidth="2" fill="none">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>

          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
