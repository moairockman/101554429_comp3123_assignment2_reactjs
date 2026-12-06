const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const morgan = require('morgan');
const mongoose = require('mongoose');
const path = require('path');

const logger = require('./utils/logger');
const userRoutes = require('./routes/userRoutes');
const employeeRoutes = require('./routes/employeeRoutes');
const errorHandler = require('./middleware/errorHandler');
const { apiLimiter } = require('./middleware/rateLimiter');

const app = express();

app.disable('x-powered-by');

app.use(helmet({
    crossOriginResourcePolicy: {
        policy: 'cross-origin'
    }
}));

app.use(cors({
    origin: process.env.CORS_ORIGIN,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(morgan(
    (tokens, req, res) => {
        return [
            tokens.method(req, res),
            req.path,
            tokens.status(req, res),
            tokens['response-time'](req, res),
            'ms'
        ].join(' ');
    },
    {
        stream: {
            write: message => logger.info(message.trim())
        }
    }
));

app.use(express.json({ limit: '100kb' }));

app.use(express.urlencoded({
    extended: false,
    limit: '100kb'
}));

app.get('/health', (req, res) => {
    const connected = mongoose.connection.readyState === 1;

    res.status(connected ? 200 : 503).json({
        status: connected ? 'UP' : 'DOWN',
        database: connected ? 'connected' : 'disconnected',
        timestamp: new Date().toISOString()
    });
});

app.use('/uploads', express.static(
    path.join(__dirname, 'uploads'),
    {
        dotfiles: 'deny',
        index: false
    }
));

app.use('/api', apiLimiter);

app.use('/api/v1/user', userRoutes);
app.use('/api/v1/emp', employeeRoutes);

app.use((req, res) => {
    res.status(404).json({
        message: 'Route not found'
    });
});

app.use(errorHandler);

module.exports = app;