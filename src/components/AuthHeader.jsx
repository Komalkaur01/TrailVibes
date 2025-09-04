import React, { useEffect, useState } from "react";
import { APP_ROUTES } from "../app/constant";
import { NavLink } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import "../assets/style.css";
import { useDispatch } from "react-redux";
import { logoutUser } from "../app/redux/slices/Authslice";
import { Logoutpop } from "./Logoutpop";

export const AuthHeader = () => {
  const [dropdownVisible, setDropdownVisible] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [logoutmodal, setlogoutmodal] = useState(false);

  const openlogout = () => {
    setlogoutmodal(true);
  };

  const closelogoutmodal = () => {
    setlogoutmodal(false);
  };

  const toggleDropdown = () => {
    setDropdownVisible(!dropdownVisible);
  };

  useEffect(() => {
    const closeDropdown = (event) => {
      if (!event.target.closest(".dropdown")) {
        setDropdownVisible(false);
      }
    };

    window.addEventListener("click", closeDropdown);
  }, []);
  const logout = () => {
    localStorage.clear();
    navigate("/");
    dispatch(logoutUser());
  };

  return (
    <div className="position-absolute w-100">
      <nav className="navbar navbar-expand-lg bg-body-tertiary header-class">
        <div className="container">
          <Link className="navbar-brand" to={APP_ROUTES.ALL_MOVIES}>
            <img src="/assets/images/logo.png" width="70" height="65" />
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div
            className="collapse navbar-collapse d-flex justify-content-end"
            id="navbarNav "
          >
            <ul className="navbar-nav loginname">
              <li className="nav-item">
                <Link
                  className="nav-link text-white"
                  to={APP_ROUTES.ALL_MOVIES}
                >
                  Movies
                </Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link text-white" to={APP_ROUTES.TV_SHOWS}>
                  Tv Shows
                </Link>
              </li>

              <li className="nav-item dropdown">
                <div
                  onClick={toggleDropdown}
                  className="d-flex align-items-center"
                >
                  <img
                    className="profile"
                    src="/assets/images/profile.jpg"
                    width="50"
                    height="50"
                    alt="Profile"
                  />
                </div>
                {dropdownVisible && (
                  <ul className="dropdown-content">
                    <li className="dropdown-item">
                      <Link to={APP_ROUTES.PROFILE} onClick={toggleDropdown}>
                        Profile
                      </Link>
                    </li>
                    <hr className="m-0" />
                    <li className="dropdown-item" onClick={openlogout}>
                      Logout
                    </li>
                  </ul>
                )}
              </li>
            </ul>
          </div>
        </div>
      </nav>
      <Logoutpop
        logoutmodal={logoutmodal}
        closelogoutmodal={closelogoutmodal}
        logout={logout}
      />
    </div>
  );
};
