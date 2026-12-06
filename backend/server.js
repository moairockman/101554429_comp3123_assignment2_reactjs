require('dotenv').config();

const app = require('./app');
const connectDB = require('./config/db');
const logger = require('./utils/logger');

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        const requiredVariables = [
            'MONGODB_URI',
            'JWT_SECRET',
            'CORS_ORIGIN'
        ];

        for (const variable of requiredVariables) {
            if (!process.env[variable]) {
                throw new Error(
                    `Missing environment variable: ${variable}`
                );
            }
        }

        if (process.env.JWT_SECRET.length < 32) {
            throw new Error(
                'JWT_SECRET must be at least 32 characters'
            );
        }

        await connectDB();

        app.listen(PORT, '0.0.0.0', () => {
            logger.info(`Server running on port ${PORT}`);
        });

    } catch (error) {
        logger.error('Server startup failed', {
            errorType: error.name
        });

        process.exit(1);
    }
};

startServer();