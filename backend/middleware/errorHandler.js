const logger = require('../utils/logger');
const multer = require('multer');

const errorHandler = (err, req, res, next) => {
    if (res.headersSent) {
        return next(err);
    }

    let status = err.status || 500;
    let message = 'An unexpected error occurred';

    if (err instanceof multer.MulterError) {
        status = 400;

        if (err.code === 'LIMIT_FILE_SIZE') {
            message = 'Image must be smaller than 2 MB';
        } else {
            message = 'Invalid file upload';
        }

    } else if (err.code === 11000) {
        status = 409;
        message = 'A record with these details already exists';

    } else if (err.name === 'ValidationError') {
        status = 400;
        message = 'Validation failed';

    } else if (err.name === 'CastError') {
        status = 400;
        message = 'Invalid record ID';

    } else if (status >= 400 && status < 500) {
        message = err.message;
    }

    logger.log(status >= 500 ? 'error' : 'warn', {
        method: req.method,
        path: req.path,
        status,
        errorType: err.name
    });

    res.status(status).json({ message });
};

module.exports = errorHandler;