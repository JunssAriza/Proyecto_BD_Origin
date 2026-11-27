require("dotenv").config();
const cloudinary = require("cloudinary").v2;

// CONFIGURACION DEL ALMACENAMIENTO EN LA NUBE

//USAMOS .trim() para eliminar espacios accidentales al final de cada linea en .env

const cloudName = (process.env.CLOUDINARY_CLOUD_NAME || "").trim();
const apiKey = (process.env.CLOUDINARY_API_KEY || "").trim();
const apiSecret = (process.env.CLOUDINARY_API_SECRET || "").trim();

cloudinary.config({
    cloud_name: cloudName,
    api_key: apiKey,
    api_secret: apiSecret
});

//Recibe imagen en formato Base64 desde el frotend, la sube a cloudinary 
//en la carpeta "mi_tienda_producto" y retorna un enlace seguro (https)

async function subirImagenCloudinary(imageBase64) {
    if (!cloudName || !apiKey || !apiSecret){
        throw new Error(
            "Faltan las credenciales de cloudinary en el .env"
        );
    }
    // Detectar si el api_secret se copio truncado "...""
    if(apiSecret.includes("...")){
        throw new Error(
            "El API_SECRET de Cloudinary está incompleto"
        );
    }

    const resultado = await cloudinary.uploader.upload(imageBase64,{
        folder: "mi_tienda_producto",
        resource_type: "image",
    });

    // Retornamos la url publica segura ( https://.......)

    return resultado.secure_url;
}

module.exports = {cloudinary, subirImagenCloudinary };