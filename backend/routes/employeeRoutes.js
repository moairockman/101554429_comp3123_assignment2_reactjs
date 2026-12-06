const express = require('express');

const auth = require('../middleware/auth');
const { upload } = require('../middleware/upload');

const {
    employeeValidator,
    employeeIdValidator,
    deleteIdValidator,
    searchValidator
} = require('../validators/employeeValidator');

const {
    getEmployees,
    createEmployee,
    getEmployee,
    updateEmployee,
    deleteEmployee,
    searchEmployees
} = require('../controllers/employeeController');

const router = express.Router();

router.use(auth);

router.get(
    '/employees',
    getEmployees
);

router.get(
    '/employees/search',
    searchValidator,
    searchEmployees
);

router.post(
    '/employees',
    upload.single('profile_picture'),
    employeeValidator,
    createEmployee
);

router.get(
    '/employees/:eid',
    employeeIdValidator,
    getEmployee
);

router.put(
    '/employees/:eid',
    employeeIdValidator,
    upload.single('profile_picture'),
    employeeValidator,
    updateEmployee
);

router.delete(
    '/employees',
    deleteIdValidator,
    deleteEmployee
);

module.exports = router;