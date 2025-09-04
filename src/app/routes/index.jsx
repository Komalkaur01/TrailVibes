import { lazy } from "react";
import { APP_ROUTES } from "../constant";

export const PUBLIC_ROUTES = [
{
    slug:APP_ROUTES.ROOT,
    component: lazy(() => import("../../layout/index")),
    exact:true,
    children:[
        {
           path:APP_ROUTES.PAGE_NOT_FOUND,
           component: lazy(() => import("../../components/PageNotFound"))

        },
        {
            path:APP_ROUTES.HOME,
            component: lazy(() => import("../../pages/Public/Home"))
        },
       
    ]
}

]

export const PROTECTED_ROUTES = [
{
    slug:APP_ROUTES.ROOT,
    exact:true,
    component: lazy( ()=> import("../../layout/index")),
    children:[
        {
            path:APP_ROUTES.LOGIN,
            component: lazy( ()=> import("../../pages/Protected/Login"))
        },
        {
            path:APP_ROUTES.SIGN_UP,
            component: lazy( ()=> import("../../pages/Protected/Signup"))
        },
    ]
}

]

export const AUTH_ROUTES = [
{
    slug:APP_ROUTES.ALL_MOVIES,
    exact:true,
    component:lazy(()=>import("../../layout/AppLayout/AppLayout")),

    children:[
        {

            path:APP_ROUTES.MOVIES,
            component:lazy(()=>import("../../pages/Auth/Movies"))
        },
        {
            path:APP_ROUTES.TV_SHOWS,
            component:lazy(()=>import("../../pages/Auth/TvShows"))
        },
        {
           path:APP_ROUTES.MOVIE_DETAILS,
           component:lazy(()=>import("../../pages/Auth/MovieDetails")),
           parameter:"/:id"
        },
        {
            path:APP_ROUTES.TV_DETAILS,
            component:lazy(()=>import("../../pages/Auth/Tvshowsdetails")),
            parameter:"/:id"
        },
        {
            path:APP_ROUTES.PROFILE,
            component:lazy(()=>import("../../pages/Auth/Profiledetails"))
        }
    ]
},

]