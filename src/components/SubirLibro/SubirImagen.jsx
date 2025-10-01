import React, { useState } from "react";
import axios from "axios";
const SubirImagen = () => {
    const [image, setImage] = useState(null);
    const handleUpload = async (e) => {
        const file = e.target.files[0]; //ejecuta el evento del archivo y nos enfocamos en la parte importante
        const formData = new FormData(); // tama la informacion de los inputs para guardarla y pasarala al obj FormData
        formData.append("file", file); //pasamos a cloudinary el archivo FILE es querido por la documentacion de cloudinary
        formData.append("upload_preset", "literalmente-el-que-quieran"); //aqui va el nombre del preset
        const res = await axios.post(
            "https://api.cloudinary.com/v1_1/dfcwqzjks/image/upload", //aqui se pega la base de datos
            formData
        );
        setImage(res.data.secure_url); // confirmamos y asignakos el vaor de la URL al estado
        console.log(res.data.secure_url); // poder ver la URL de la imagen en consola
        localStorage.setItem("img",res.data.secure_url)
    };
    return (
        <div>
            <input type="file" onChange={handleUpload} /> {/* toma la funcion de la imagen y la ehecuta cuando cambia, es decir cuando ppsamos de una imagen a otra */}
            {image && <img src={image} alt="Uploaded" />}{/* si hay imagen, la muestra */}
        </div>
    );
};
export default SubirImagen;
