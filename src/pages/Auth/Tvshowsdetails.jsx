import React, { useEffect, useState } from "react";
import { MEDIA_URLS, MOVIE_API_KEY } from "../../app/constant";
import axios from "axios";
import { useParams } from "react-router-dom";
import { Card } from "react-bootstrap";
import { MovieDetailPop } from "../../components/MovieDetailPop";
import { FaPlay } from "react-icons/fa";
import { buildStyles, CircularProgressbar } from "react-circular-progressbar";
import moment from "moment";
import "react-circular-progressbar/dist/styles.css";

const Tvshowsdetails = () => {
  const { id } = useParams();
  const [tvdetails, settvdetails] = useState({});
  const [movieTeaser, setMovieTeaser] = useState("");
  const [trailerModal, setTrailerModal] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const openTrailer = () => {
    setTrailerModal(true);
  };

  const closeTrailerModal = () => {
    setTrailerModal(false);
  };

  const fetchtvteaser = async () => {
    try {
      const response = await axios.get(
        `https://api.themoviedb.org/3/tv/${id}/videos`,
        {
          params: {
            api_key: MOVIE_API_KEY,
          },
        }
      );
      if (response.status === 200) {
        const videoTeaser = response.data?.results.find((item, index) => {
          if (
            item.name === "Official Trailer" ||
            item.name === "Original Trailer" ||
            item.name === "Trailer"
          ) {
            return item;
          } else {
            return item;
          }
        });
        if (videoTeaser) {
          setMovieTeaser(videoTeaser.key);
        }
      }
    } catch (err) {
      console.log(err);
    }
  };

  const fetchtvdetails = async () => {
    try {
      const response = await axios.get(
        `https://api.themoviedb.org/3/tv/${id}`,
        {
          params: {
            api_key: MOVIE_API_KEY,
          },
        }
      );
      if (response.status === 200) {
        settvdetails(response.data);
        setIsLoading(false);
      }
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchtvteaser();
    fetchtvdetails();
  }, []);

  if (isLoading) {
    return <p>Loading....</p>;
  }
  return (
    <div>
      <section
        className="movie-teaser"
        style={{
          background: `url(
              ${MEDIA_URLS.POSTER_LINK}${tvdetails?.backdrop_path}
            )`,
        }}
      >
        <div className="container h-100 py-5 position-relative z-3 text-white">
          <div className="row h-100">
            <div className="col-6 h-100 d-flex  align-items-end">
              <div className="d-flex gap-2 align-items-center">
                <div className="" style={{ width: 70, height: 70 }}>
                  <CircularProgressbar
                    styles={buildStyles({
                      textColor: "red",
                      trailColor: "transparent",
                      pathColor: "red",
                    })}
                    value={tvdetails.vote_average}
                    maxValue={10}
                    text={`${tvdetails.vote_average}`}
                  />
                </div>
                <div>
                  <div className="d-flex">
                    <h1>{tvdetails.name}</h1>
                  </div>
                  <p className="m-0">{tvdetails.tagline}</p>
                </div>
              </div>
            </div>
            <div className="col-6 h-100 d-flex justify-content-end align-items-end">
              <button
                onClick={openTrailer}
                className="trailer-btn d-flex align-items-center gap-2 py-2 px-4"
              >
                <FaPlay />
                Watch Trailer
              </button>
            </div>
          </div>
        </div>
      </section>
      <section className="movie-detail">
        <div className="container details-bg position-relative z-3">
          <div className="row position-relative z-3">
            <div className="col-3">
              <Card>
                <Card.Img
                  src={`${MEDIA_URLS.POSTER_LINK}${tvdetails.poster_path}`}
                />
              </Card>
            </div>
            <div className="col-9">
              <h3 className="">Overview</h3>
              <p className="mt-2 text-variant">{`${tvdetails.overview} `}</p>
              <div className="mb-4">
                <h5 className="mb-3">Languages</h5>
                {tvdetails?.spoken_languages.length > 0 &&
                  tvdetails?.spoken_languages.map((item, index) => (
                    <span key={index} className="genres-styles ">
                      {item.name}
                    </span>
                  ))}
              </div>

              <div className="mb-4">
                <h5 className="mb-3">Genres</h5>
                {tvdetails?.genres.length > 0 &&
                  tvdetails?.genres.map((item, index) => (
                    <span key={index} className="genres-styles ">
                      {item.name}
                    </span>
                  ))}
              </div>

              <div className="mb-3">
                <h5 className="mb-3">Seasons</h5>

                {tvdetails?.seasons.length > 0 &&
                  tvdetails?.seasons.map((item, index) => (
                    <div key={index} className="d-inline-flex">
                      <span className="genres-styles ">{item.name}</span>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      <MovieDetailPop
        trailerModal={trailerModal}
        closeTrailerModal={closeTrailerModal}
        movieTeaser={movieTeaser}
      />
    </div>
  );
};

export default Tvshowsdetails;
