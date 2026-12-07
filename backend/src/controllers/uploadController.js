import { v2 as cloudinary } from 'cloudinary';
import { sendError, sendSuccess } from '../utils/apiResponse.js';

export async function uploadProductImage(req, res, next) {
  try {
    const { imageData } = req.body || {};
    if (!imageData || typeof imageData !== 'string') {
      return sendError(res, 'Image data is required.', 400);
    }

    const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
    const apiKey = process.env.CLOUDINARY_API_KEY;
    const apiSecret = process.env.CLOUDINARY_API_SECRET;

    if (!cloudName || !apiKey || !apiSecret) {
      return sendError(res, 'Cloudinary credentials are not configured on the server.', 503);
    }

    cloudinary.config({
      cloud_name: cloudName,
      api_key: apiKey,
      api_secret: apiSecret,
    });

    const result = await cloudinary.uploader.upload(imageData, {
      folder: 'national-furniture/products',
      transformation: [{ quality: 'auto', fetch_format: 'auto' }],
    });

    return sendSuccess(
      res,
      { url: result.secure_url, publicId: result.public_id },
      'Image uploaded and enhanced on Cloudinary.',
      201
    );
  } catch (err) {
    return next(err);
  }
}
