const multer = require('multer');
const sharp = require('sharp');
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');

const uploadDirectory = path.join(
    __dirname,
    '../uploads'
);

fs.mkdirSync(uploadDirectory, { recursive: true });

const allowedTypes = [
    'image/jpeg',
    'image/png',
    'image/webp'
];

const upload = multer({
    storage: multer.memoryStorage(),

    limits: {
        fileSize: 2 * 1024 * 1024,
        files: 1,
        fields: 20,
        fieldSize: 16 * 1024
    },

    fileFilter: (req, file, cb) => {
        if (!allowedTypes.includes(file.mimetype)) {
            const error = new Error(
                'Only JPEG, PNG and WebP images are allowed'
            );

            error.status = 400;
            return cb(error);
        }

        cb(null, true);
    }
});

const saveImage = async (file) => {
    if (!file) return null;

    const filename = `${crypto.randomUUID()}.webp`;
    const destination = path.join(
        uploadDirectory,
        filename
    );

    let imageBuffer;

    try {
        const image = sharp(file.buffer, {
            limitInputPixels: 16000000
        });

        const metadata = await image.metadata();

        if (!['jpeg', 'png', 'webp'].includes(metadata.format)) {
            throw new Error('Unsupported image format');
        }

        imageBuffer = await image
            .rotate()
            .resize(800, 800, {
                fit: 'inside',
                withoutEnlargement: true
            })
            .webp({ quality: 85 })
            .toBuffer();

    } catch (error) {
        const invalidImage = new Error(
            'Invalid or corrupted image file'
        );

        invalidImage.status = 400;
        throw invalidImage;
    }

    await fs.promises.writeFile(
        destination,
        imageBuffer,
        { flag: 'wx' }
    );

    return `/uploads/${filename}`;
};

const removeImage = async (imagePath) => {
    if (!imagePath) return;

    const validPath =
        /^\/uploads\/[a-f0-9-]{36}\.webp$/i;

    if (!validPath.test(imagePath)) return;

    const filename = path.basename(imagePath);

    try {
        await fs.promises.unlink(
            path.join(uploadDirectory, filename)
        );
    } catch (error) {
        if (error.code !== 'ENOENT') {
            throw error;
        }
    }
};

module.exports = {
    upload,
    saveImage,
    removeImage
};