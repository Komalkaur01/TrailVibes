export const FIREBASE_API_KEY = import.meta.env.VITE_FIREBASE_API_KEY;

export const FIREBASE_AUTH_DOMAIN = import.meta.env.VITE_FIREBASE_AUTH_DOMAIN;

export const FIREBASE_PROJECT_ID = import.meta.env.VITE_FIREBASE_PROJECT_ID;

export const FIREBASE_STORAGE_ID = import.meta.env.VITE_FIREBASE_STORAGE_ID;

export const FIREBASE_MESSAGE_ID = import.meta.env.VITE_FIREBASE_MESSAGE_ID;

export const FIREBASE_APP_ID = import.meta.env.VITE_FIREBASE_APP_ID;

export const MOVIE_API_KEY = import.meta.env.VITE_MOVIE_API_KEY;

export const MOVIE_API_ACCESSTOKEN = import.meta.env
  .VITE_MOVIE_API_READACCESSTOKEN;

export const APP_ROUTES = {
  ROOT: "/",
  HOME: "/",
  LOGIN: "/login",
  FEATURE: "/feature",
  DEFATIL_FEATURE: "/feature-detail",
  SIGN_UP: "/signup",
  ALL_MOVIES: "/all-movies",
  MOVIES: "/all-movies",
  PAGE_NOT_FOUND: "*",
  PRIVACY_POLICY: "/pricay-policy",
  TV_SHOWS: "/all-movies/tv-shows",
  MOVIE_DETAILS: "/all-movies",
  TV_DETAILS: "/all-movies/tv-shows",
  PROFILE: "/all-movies/profile"
};

export const ACTIONS_TYPE = {
  LOGGEDIN_SUCCESS: "LOGGEDIN_SUCCESS",
};

export const MEDIA_URLS = {
  POSTER_LINK: "https://image.tmdb.org/t/p/w500",
};
