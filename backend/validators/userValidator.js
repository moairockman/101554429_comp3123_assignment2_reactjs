const { body, validationResult } = require('express-validator');

const validate = (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(400).json({
            message: 'Validation failed',
            errors: errors.array().map(error => ({
                field: error.path,
                message: error.msg
            }))
        });
    }

    next();
};

const signupValidator = [
    body('username')
        .isString()
        .bail()
        .trim()
        .isLength({ min: 3, max: 30 })
        .withMessage('Username must be 3-30 characters')
        .matches(/^[a-zA-Z0-9_]+$/)
        .withMessage('Username contains invalid characters'),

    body('email')
        .isString()
        .bail()
        .trim()
        .isEmail()
        .withMessage('Enter a valid email address')
        .normalizeEmail(),

    body('password')
        .isString()
        .bail()
        .isLength({ min: 8, max: 72 })
        .withMessage('Password must be 8-72 characters')
        .custom(value => Buffer.byteLength(value, 'utf8') <= 72)
        .withMessage('Password must not exceed 72 bytes')
        .matches(/[A-Z]/)
        .withMessage('Password requires an uppercase letter')
        .matches(/[a-z]/)
        .withMessage('Password requires a lowercase letter')
        .matches(/[0-9]/)
        .withMessage('Password requires a number'),

    validate
];

const loginValidator = [
    body('username')
        .optional()
        .isString()
        .bail()
        .trim()
        .isLength({ min: 3, max: 30 })
        .matches(/^[a-zA-Z0-9_]+$/),

    body('email')
        .optional()
        .isString()
        .bail()
        .trim()
        .isEmail()
        .normalizeEmail(),

    body('password')
        .isString()
        .bail()
        .notEmpty()
        .withMessage('Password is required')
        .custom(value => Buffer.byteLength(value, 'utf8') <= 72),

    body().custom(value => {
        if (!value || Boolean(value.username) === Boolean(value.email)) {
            throw new Error('Provide either a username or an email');
        }

        return true;
    }),

    validate
];

module.exports = {
    signupValidator,
    loginValidator,
    validate
};