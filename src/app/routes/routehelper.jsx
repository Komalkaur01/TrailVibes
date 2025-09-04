import { Navigate } from "react-router-dom"
import { APP_ROUTES } from "../constant"

export const Authroutescheck = ({isLoggedIn,children})=>
{
return isLoggedIn ? children : <Navigate to={APP_ROUTES.LOGIN}/> 
}

export const Publicroutescheck = ({children})=>
{
return children
}

export const Protectedroutescheck = ({isLoggedIn,children})=>
{
return !isLoggedIn ? children : <Navigate to={APP_ROUTES.ALL_MOVIES}/>
}