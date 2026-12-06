const Employee = require('../models/Employee');
const logger = require('../utils/logger');

const {
    saveImage,
    removeImage
} = require('../middleware/upload');

const employeeFields = [
    'first_name',
    'last_name',
    'email',
    'gender',
    'position',
    'department',
    'salary',
    'date_of_joining'
];

const getEmployeeData = (body) => {
    const data = {};

    for (const field of employeeFields) {
        if (body[field] !== undefined) {
            data[field] = body[field];
        }
    }

    return data;
};

const safeRemoveImage = async (imagePath) => {
    try {
        await removeImage(imagePath);
    } catch (error) {
        logger.warn('Image cleanup failed', {
            errorType: error.name
        });
    }
};

const escapeRegex = (value) => {
    return value.replace(
        /[.*+?^${}()|[\]\\]/g,
        '\\$&'
    );
};

// GET ALL EMPLOYEES

const getEmployees = async (req, res, next) => {
    try {
        const employees = await Employee.find({
            owner: req.user._id
        }).sort({ createdAt: -1 });

        res.status(200).json(employees);

    } catch (error) {
        next(error);
    }
};

// CREATE EMPLOYEE

const createEmployee = async (req, res, next) => {
    let imagePath = null;

    try {
        const data = getEmployeeData(req.body);

        if (req.file) {
            imagePath = await saveImage(req.file);
        }

        const employee = await Employee.create({
            ...data,
            owner: req.user._id,
            profile_picture: imagePath || ''
        });

        logger.info('Employee created', {
            employeeId: employee._id.toString(),
            userId: req.user._id.toString()
        });

        res.status(201).json(employee);

    } catch (error) {
        await safeRemoveImage(imagePath);
        next(error);
    }
};

// GET ONE EMPLOYEE

const getEmployee = async (req, res, next) => {
    try {
        const employee = await Employee.findOne({
            _id: req.params.eid,
            owner: req.user._id
        });

        if (!employee) {
            return res.status(404).json({
                message: 'Employee not found'
            });
        }

        res.status(200).json(employee);

    } catch (error) {
        next(error);
    }
};

// UPDATE EMPLOYEE

const updateEmployee = async (req, res, next) => {
    let newImage = null;

    try {
        const filter = {
            _id: req.params.eid,
            owner: req.user._id
        };

        const employee = await Employee.findOne(filter);

        if (!employee) {
            return res.status(404).json({
                message: 'Employee not found'
            });
        }

        const data = getEmployeeData(req.body);
        const oldImage = employee.profile_picture;

        if (req.file) {
            newImage = await saveImage(req.file);
            data.profile_picture = newImage;
        }

        const updated = await Employee.findOneAndUpdate(
            filter,
            { $set: data },
            {
                new: true,
                runValidators: true
            }
        );

        if (!updated) {
            await safeRemoveImage(newImage);

            return res.status(404).json({
                message: 'Employee not found'
            });
        }

        if (newImage && oldImage) {
            await safeRemoveImage(oldImage);
        }

        logger.info('Employee updated', {
            employeeId: updated._id.toString(),
            userId: req.user._id.toString()
        });

        res.status(200).json(updated);

    } catch (error) {
        await safeRemoveImage(newImage);
        next(error);
    }
};

// DELETE EMPLOYEE

const deleteEmployee = async (req, res, next) => {
    try {
        const employee = await Employee.findOneAndDelete({
            _id: req.query.eid,
            owner: req.user._id
        });

        if (!employee) {
            return res.status(404).json({
                message: 'Employee not found'
            });
        }

        await safeRemoveImage(employee.profile_picture);

        logger.info('Employee deleted', {
            employeeId: employee._id.toString(),
            userId: req.user._id.toString()
        });

        res.status(204).send();

    } catch (error) {
        next(error);
    }
};

// SEARCH EMPLOYEES

const searchEmployees = async (req, res, next) => {
    try {
        const { department, position } = req.query;

        const filter = {
            owner: req.user._id
        };

        if (department) {
            filter.department = {
                $regex: escapeRegex(department),
                $options: 'i'
            };
        }

        if (position) {
            filter.position = {
                $regex: escapeRegex(position),
                $options: 'i'
            };
        }

        const employees = await Employee.find(filter)
            .sort({ createdAt: -1 });

        res.status(200).json(employees);

    } catch (error) {
        next(error);
    }
};

module.exports = {
    getEmployees,
    createEmployee,
    getEmployee,
    updateEmployee,
    deleteEmployee,
    searchEmployees
};