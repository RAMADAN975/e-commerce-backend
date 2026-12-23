require("dotenv").config();

console.log("ENV CHECK:", {
  cloud_name: !!process.env.CLOUD_NAME,
  api_key: !!process.env.API_KEY,
  api_secret: !!process.env.API_SECRET,
});

const cloudinary = require("./config/cloudinary");

cloudinary.uploader
  .upload("https://res.cloudinary.com/demo/image/upload/sample.jpg", {
    folder: "e-commerce/test",
  })
  .then((result) => {
    console.log("UPLOAD SUCCESS:", result.secure_url);
  })
  .catch((err) => {
    console.error("UPLOAD FAILED");
    console.error("Name:", err.name);
    console.error("Status:", err.http_code);
    console.error("Message:", err.message);
    console.dir(err, { depth: 6 });
  });
