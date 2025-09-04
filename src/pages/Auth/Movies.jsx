import axios from "axios";
import React, { useEffect, useState } from "react";
import { APP_ROUTES, MEDIA_URLS, MOVIE_API_KEY } from "../../app/constant";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { Button, Card } from "react-bootstrap";
import { Link } from "react-router-dom";
const Movies = () => {
  const [popularmov, setpopularmov] = useState([]);
  const [trending, setrending] = useState([]);
  const [toprated, settoprated] = useState([]);
  const [upcoming, setupcoming] = useState([]);

  //popular movies//
  const fetchMovies = async () => {
    try {
      const response = await axios.get(
        "https://api.themoviedb.org/3/movie/popular",
        {
          params: {
            api_key: MOVIE_API_KEY,
          },
        }
      );

      if (response.status === 200) {
        setpopularmov(response.data.results);
      }
    } catch (err) {
      console.log(err);
    }
  };

  // trending movies//
  const fetchtrendMovies = async () => {
    console.log("enter herere--->");
    try {
      const response = await axios.get(
        "https://api.themoviedb.org/3/trending/movie/day",
        {
          params: {
            api_key: MOVIE_API_KEY,
          },
        }
      );
      if (response.status === 200) {
        setrending(response.data.results);
      }
    } catch (err) {
      console.log(err);
    }
  };

  const fetchtopMovies = async () => {
    try {
      const response = await axios.get(
        "https://api.themoviedb.org/3/movie/top_rated",
        {
          params: {
            api_key: MOVIE_API_KEY,
          },
        }
      );
      if (response.status === 200) {
        settoprated(response.data.results);
      }
    } catch (err) {
      console.log(err);
    }
  };

  const fetchupcoming = async () => {
    try {
      const response = await axios.get(
        "https://api.themoviedb.org/3/movie/upcoming",
        {
          params: {
            api_key: MOVIE_API_KEY,
          },
        }
      );
      if (response.status === 200) {
        setupcoming(response.data.results);
      }
    } catch (err) {
      console.log(err);
    }
  };

  var settings = {
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
  };

  useEffect(() => {
    fetchMovies();
    fetchtrendMovies();
    fetchtopMovies();
    fetchupcoming();
  }, []);

  return (
    <div className="auth-background">
      <section className="main-section text-white">
        <div className="container ">
          <div className="row">
            <div className="col welcome">
              <h1>Welcome.</h1>
              <h4>Explore millions of movies and Tv shows...</h4>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className=" mt-5 container">
          <div className="row">
            <div className="col">
              <h3 className="text-white">Popular Movies</h3>

              <Slider {...settings} className="p-2">
                {popularmov.length > 0 &&
                  popularmov.map((item, index) => (
                    <Link
                      to={`${APP_ROUTES.MOVIE_DETAILS}/${item.id}`}
                      key={item.id}
                    >
                      <div key={item.id} className="inner-div">
                        <Card
                          style={{
                            height: "100%",
                            backgroundColor: "transparent",
                          }}
                        >
                          <Card.Img
                            variant="top"
                            src={`  ${MEDIA_URLS.POSTER_LINK}${item.poster_path}   `}
                          />
                          <Card.Body>
                            <Card.Title className="text-white">
                              {" "}
                              {item.original_title}
                            </Card.Title>
                            <div>
                              <span className="relase-date">
                                {item.release_date}
                              </span>
                            </div>
                          </Card.Body>
                        </Card>
                      </div>
                    </Link>
                  ))}
              </Slider>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="row">
            <div className="col">
              <h3 className="text-white">Trending Movies</h3>

              <Slider {...settings} className="p-2">
                {trending.length > 0 &&
                  trending.map((item, index) => (
                    <Link
                      to={`${APP_ROUTES.MOVIE_DETAILS}/${item.id}`}
                      key={item.id}
                    >
                      <div key={index} className="inner-div">
                        <Card
                          style={{
                            height: "100%",
                            backgroundColor: "transparent",
                          }}
                        >
                          <Card.Img
                            variant="top"
                            src={`${MEDIA_URLS.POSTER_LINK}${item.poster_path}`}
                          />
                          <Card.Body>
                            <Card.Title className="text-white">
                              {" "}
                              {item.original_title}
                            </Card.Title>
                            <p className="relase-date">{item.release_date}</p>
                          </Card.Body>
                        </Card>
                      </div>
                    </Link>
                  ))}
              </Slider>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className=" container">
          <div className="row">
            <div className="col">
              <h3 className="text-white">Top-Rated Movies</h3>

              <Slider {...settings} className="p-2">
                {toprated.length > 0 &&
                  toprated.map((item, index) => (
                    <Link
                      to={`${APP_ROUTES.MOVIE_DETAILS}/${item.id}`}
                      key={item.id}
                    >
                      <div key={index} className="inner-div">
                        <Card
                          style={{
                            height: "100%",
                            backgroundColor: "transparent",
                          }}
                        >
                          <Card.Img
                            variant="top"
                            src={`${MEDIA_URLS.POSTER_LINK}${item.poster_path}`}
                          />
                          <Card.Body>
                            <Card.Title className="text-white">
                              {" "}
                              {item.original_title}
                            </Card.Title>
                            <p className="relase-date">{item.release_date}</p>
                          </Card.Body>
                        </Card>
                      </div>
                    </Link>
                  ))}
              </Slider>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className=" container">
          <div className="row">
            <div className="col">
              <h3 className="text-white">Upcoming Movies</h3>

              <Slider {...settings} className="p-2">
                {upcoming.length > 0 &&
                  upcoming.map((item, index) => (
                    <Link
                      to={`${APP_ROUTES.MOVIE_DETAILS}/${item.id}`}
                      key={item.id}
                    >
                      <div key={index} className="inner-div">
                        <Card
                          style={{
                            height: "100%",
                            backgroundColor: "transparent",
                          }}
                        >
                          <Card.Img
                            variant="top"
                            src={`${MEDIA_URLS.POSTER_LINK}${item.poster_path}`}
                          />
                          <Card.Body>
                            <Card.Title className="text-white">
                              {" "}
                              {item.original_title}
                            </Card.Title>
                            <p className="relase-date">{item.release_date}</p>
                          </Card.Body>
                        </Card>
                      </div>
                    </Link>
                  ))}
              </Slider>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Movies;
