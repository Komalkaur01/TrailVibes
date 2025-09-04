import React, { useEffect, useState } from "react";
import "../../assets/style.css";
import { APP_ROUTES, MOVIE_API_KEY } from "../../app/constant";
import { Link } from "react-router-dom";
import axios from "axios";
const Home = () => {

  return (
    <section className="public-section">
      <div className="container">

      <div className="row justify-content-center">
        <div className="col-6 text-center">
          <h1 className="text-white">
            Welcome to
            <span className=" ABC px-2">TRAILVIBE</span>
            
          </h1>
          <h3 className="text-white p-3">Watch Movies and Tv-shows trailers, Anytime Anywhere.</h3>
          <Link to={APP_ROUTES.LOGIN}>
            <button className="btn btn-danger w-50">Get Started </button>
          </Link>
        </div>
      </div>
      </div>
    </section>
  );
};

export default Home;
