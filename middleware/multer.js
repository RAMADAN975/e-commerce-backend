const cloudinary = require("../config/cloudinary");
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const multer = require("multer");

const storage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: "e-commerce/products",
    allowed_formats: ["jpg", "jpeg", "png", "WebP", "aviv"],
  },
});

const upload = multer({ storage });

module.exports = upload;
