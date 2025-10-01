import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Home from "../pages/Home";
import MisionYvision from "../pages/MisionYvision";
import SubirLibro from "../pages/SubirLibro";
import PerfilLibro from "../pages/PerfilLibro";
import PerfilUsuario from "../pages/PerfilUsuario";

function Routing() {
    return(
        <Router>
            <Routes>
                <Route path="/" element={<Login/>}/>
                <Route path="/register" element={<Register/>}/>
                <Route path="/main" element={<Home/>}/>
                <Route path="/MisionYvision" element={<MisionYvision/>}/>
                <Route path="/subirLibro" element={<SubirLibro/>}/>
                <Route path="/perfilLibro" element={<PerfilLibro/>}/>
                <Route path="/usuario" element={<PerfilUsuario/>}/>
            </Routes>
        </Router>
    )
}

export default Routing