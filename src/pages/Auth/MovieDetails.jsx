import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { MEDIA_URLS, MOVIE_API_KEY } from "../../app/constant";
import { FaPlay } from "react-icons/fa";
import { buildStyles, CircularProgressbar } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import moment from "moment";
import { Card } from "react-bootstrap";
import { MovieDetailPop } from "../../components/MovieDetailPop";

const MovieDetails = () => {
  const { id } = useParams();
  const [movieTeaser, setMovieTeaser] = useState("");
  const [moviesDetails, setMovieDetails] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [trailerModal, setTrailerModal] = useState(false);

  const openTrailer = () => {
    setTrailerModal(true);
  };

  const closeTrailerModal = () => {
    setTrailerModal(false);
  };

  const fetchMovieTeaser = async () => {
    try {
      const response = await axios.get(
        `https://api.themoviedb.org/3/movie/${id}/videos`,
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

  const fetchMovieDetails = async () => {
    try {
      const response = await axios.get(
        `https://api.themoviedb.org/3/movie/${id}`,
        {
          params: {
            api_key: MOVIE_API_KEY,
          },
        }
      );
      if (response.status === 200) {
        setMovieDetails(response.data);
        setIsLoading(false);
      }
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchMovieDetails();
    fetchMovieTeaser();
  }, []);

  console.log(movieTeaser, "movie teaser");
  if (isLoading) {
    return <p>Loading....</p>;
  }

  if (error) {
    return <p>Something went wrong</p>;
  }

  return (
    <div>
      <section
        className="movie-teaser"
        style={{
          background: `url(
              ${MEDIA_URLS.POSTER_LINK}${moviesDetails?.backdrop_path}
            )`,
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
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
                    value={moviesDetails.vote_average}
                    maxValue={10}
                    text={`${moviesDetails.vote_average}`}
                  />
                </div>
                <div>
                  <div className="d-flex">
                    <h1>{moviesDetails.title}</h1>
                    <span className="ms-3 mt-3 text-secondary">
                      {moment(moviesDetails.release_date).year()}
                    </span>
                  </div>
                  <p className="m-0">{moviesDetails.tagline}</p>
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
                  src={`${MEDIA_URLS.POSTER_LINK}${moviesDetails.poster_path}`}
                />
              </Card>
            </div>
            <div className="col-9">
              <div className="d-flex align-items-center"></div>
              <h3 className="mt-4">Overview</h3>
              <p className="text-variant">{`${moviesDetails.overview} `}</p>

              <div className="mb-4">
                <h5 className="mb-4">Languages</h5>
                {moviesDetails?.spoken_languages.length > 0 &&
                  moviesDetails?.spoken_languages.map((item, index) => (
                    <span key={index} className="genres-styles ">
                      {item.name}
                    </span>
                  ))}
                <br />
              </div>
              <div className="mb-4">
                <h5 className="mb-4">Genres </h5>
                {moviesDetails?.genres.length > 0 &&
                  moviesDetails?.genres.map((item, index) => (
                    <span key={index} className="genres-styles ">
                      {item.name}
                    </span>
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

export default MovieDetails;
