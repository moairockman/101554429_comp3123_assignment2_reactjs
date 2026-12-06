const { body, param, query } = require('express-validator');
const { validate } = require('./userValidator');

const employeeValidator = [
    body('first_name')
        .isString()
        .bail()
        .trim()
        .isLength({ min: 1, max: 50 })
        .withMessage('First name is required'),

    body('last_name')
        .isString()
        .bail()
        .trim()
        .isLength({ min: 1, max: 50 })
        .withMessage('Last name is required'),

    body('email')
        .isString()
        .bail()
        .trim()
        .isEmail()
        .withMessage('Enter a valid email address')
        .normalizeEmail(),

    body('gender')
        .isIn(['Male', 'Female', 'Other'])
        .withMessage('Select a valid gender'),

    body('position')
        .isString()
        .bail()
        .trim()
        .isLength({ min: 1, max: 100 })
        .withMessage('Position is required'),

    body('department')
        .isString()
        .bail()
        .trim()
        .isLength({ min: 1, max: 100 })
        .withMessage('Department is required'),

    body('salary')
        .isFloat({ min: 0.01, max: 100000000 })
        .withMessage('Enter a valid positive salary')
        .toFloat(),

    body('date_of_joining')
        .isISO8601({ strict: true })
        .withMessage('Enter a valid joining date'),

    validate
];

const employeeIdValidator = [
    param('eid')
        .isMongoId()
        .withMessage('Invalid employee ID'),

    validate
];

const deleteIdValidator = [
    query('eid')
        .isMongoId()
        .withMessage('Invalid employee ID'),

    validate
];

const searchValidator = [
    query('department')
        .optional()
        .isString()
        .bail()
        .trim()
        .isLength({ min: 1, max: 100 }),

    query('position')
        .optional()
        .isString()
        .bail()
        .trim()
        .isLength({ min: 1, max: 100 }),

    query().custom(value => {
        if (!value.department && !value.position) {
            throw new Error(
                'Provide a department or position'
            );
        }

        return true;
    }),

    validate
];

module.exports = {
    employeeValidator,
    employeeIdValidator,
    deleteIdValidator,
    searchValidator
};