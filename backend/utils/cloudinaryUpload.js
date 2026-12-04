const cloudinary = require("cloudinary").v2;

let sharp = null;
try {
  sharp = require("sharp");
} catch {
  // Fallback: Cloudinary will convert to WebP on upload if sharp native binary isn't available on host
  sharp = null;
}

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

/**
 * Converts an image buffer to WebP (via sharp if available, plus Cloudinary format: "webp")
 * and uploads it to Cloudinary.
 */
async function uploadBufferAsWebp(buffer, folder) {
  let uploadBuffer = buffer;
  if (sharp) {
    uploadBuffer = await sharp(buffer).rotate().webp({ quality: 82 }).toBuffer();
  }

  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder,
        format: "webp",
        resource_type: "image",
      },
      (error, result) => {
        if (error) return reject(error);
        resolve(result);
      }
    );
    stream.end(uploadBuffer);
  });
}

module.exports = { cloudinary, uploadBufferAsWebp };
