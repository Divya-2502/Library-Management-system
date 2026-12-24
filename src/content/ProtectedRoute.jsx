import { useContext } from "react";
import {Authcontext} from "./AuthContent";
import { Navigate, Outlet } from "react-router-dom";

function ProtectedRoute(){
    const {user} = useContext(Authcontext)
    return user ? <Outlet/> : <Navigate to='/login' replace/>;
}

export default ProtectedRoute