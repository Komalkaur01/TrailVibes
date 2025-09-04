import React from "react";
import { Link, NavLink } from "react-router-dom";
import { APP_ROUTES } from "../app/constant";
import "../assets/style.css";

export const Header = () => {
  return (
    <>
      <nav className="navbar navbar-expand-lg bg-body-tertiary header-class">
        <div className="container-fluid">
          <Link className="navbar-brand" to={APP_ROUTES.HOME}>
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
                <NavLink className="nav-link text-white" to={APP_ROUTES.LOGIN}>
                  Login
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink
                  className="nav-link text-white"
                  to={APP_ROUTES.SIGN_UP}
                >
                  Signup
                </NavLink>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
};
