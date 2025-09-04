import axios from "axios";
import React, { useEffect, useState } from "react";
import { APP_ROUTES, MEDIA_URLS, MOVIE_API_KEY } from "../../app/constant";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { Card } from "react-bootstrap";
import { Link } from "react-router-dom";

const TvShows = () => {
  const [populartvshow, setpopulartvshow] = useState([]);
  const [trendingtvshow, settrendingtvshow] = useState([]);
  const [topratedtvshow, settopratedtvshow] = useState([]);
  const [onairtvshow, setonairtvshow] = useState([]);

  const fetchpoptv = async () => {
    try {
      const result = await axios.get(
        "https://api.themoviedb.org/3/tv/popular",
        {
          params: {
            api_key: MOVIE_API_KEY,
          },
        }
      );

      if (result.status === 200) {
        setpopulartvshow(result.data.results);
        console.log(result.data.results, "tv showsssss--->");
      }
    } catch (err) {
      console.log(err);
    }
  };

  const fetchtrendingtv = async () => {
    try {
      const result = await axios.get(
        "https://api.themoviedb.org/3/trending/tv/day",
        {
          params: {
            api_key: MOVIE_API_KEY,
          },
        }
      );
      if (result.status === 200) {
        settrendingtvshow(result.data.results);
      }
    } catch (err) {
      console.log(err);
    }
  };

  const fetchtoptv = async () => {
    try {
      const result = await axios.get(
        "https://api.themoviedb.org/3/tv/top_rated",
        {
          params: {
            api_key: MOVIE_API_KEY,
          },
        }
      );
      if (result.status === 200) {
        settopratedtvshow(result.data.results);
      }
    } catch (err) {
      console.log(err);
    }
  };

  const fetchonairtv = async () => {
    try {
      const result = await axios.get(
        "https://api.themoviedb.org/3/tv/on_the_air",
        {
          params: {
            api_key: MOVIE_API_KEY,
          },
        }
      );
      if (result.status === 200) {
        setonairtvshow(result.data.results);
      }
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchpoptv(), fetchtrendingtv(), fetchtoptv(), fetchonairtv();
  }, []);

  var settings = {
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
  };

  return (
    <div className="auth-background">
      <section className="main-section text-white">
        <div className="container ">
          <div className="row">
            <div className="col welcome">
              <h1>Welcome.</h1>
              <h4>Explore millions of Tv shows...</h4>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className=" mt-5 container">
          <div className="row">
            <div className="col">
              <h3 className="text-white">Popular Tv-Shows</h3>
              <Slider {...settings} className="p-2">
                {populartvshow.map((item, index) => (
                  <Link
                    to={`${APP_ROUTES.TV_DETAILS}/${item.id}`}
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
                          src={`${MEDIA_URLS.POSTER_LINK}${item.poster_path}`}
                        />
                        <Card.Body>
                          <Card.Title className="text-white">
                            {" "}
                            {item.original_name}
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
        <div className=" mt-5 container">
          <div className="row">
            <div className="col">
              <h3 className="text-white">Trending Tv-Shows</h3>
              <Slider {...settings} className="p-2">
                {trendingtvshow.map((item, index) => (
                  <Link
                    to={`${APP_ROUTES.TV_DETAILS}/${item.id}`}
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
                            {item.original_name}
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
        <div className=" mt-5 container">
          <div className="row">
            <div className="col">
              <h3 className="text-white">Top-Rated Tv-Shows</h3>
              <Slider {...settings} className="p-2">
                {topratedtvshow.map((item, index) => (
                  <Link
                    to={`${APP_ROUTES.TV_DETAILS}/${item.id}`}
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
                            {item.original_name}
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
        <div className=" mt-5 container">
          <div className="row">
            <div className="col">
              <h3 className="text-white"> On Air Tv-Shows</h3>
              <Slider {...settings} className="p-2">
                {onairtvshow.map((item, index) => (
                  <Link
                    to={`${APP_ROUTES.TV_DETAILS}/${item.id}`}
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
                            {item.original_name}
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
    </div>
  );
};

export default TvShows;
