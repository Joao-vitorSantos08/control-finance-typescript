import {Routes, Route, Navigate } from "react-router-dom";
import Login from "../page/login";
import Register from "../page/register";
import Dashboard from "../page/dashboard";
import Private from "./privite";
const RoutApp = () =>{
        return(
          
                <Routes>
                    <Route path="/" element={<Login/>}/> 
                    <Route path="/register" element={<Register/>}/>
                    <Route path="/dashboard" element={<Private><Dashboard/></Private>} />
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
        )
}

export default RoutApp