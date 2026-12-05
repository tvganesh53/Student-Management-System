
const express = require("express");
const router = express.Router();

const {
    body,
    param,
    validationResult
} = require("express-validator");

const {
    createStudent,
    getAllStudents,
    getStudentById,
    updateStudent,
    deleteStudent
} = require("../controllers/studentController");

// ===============================
// Student Validation Middleware
// ===============================

const validateStudent = [
    body("name")
        .trim()
        .notEmpty()
        .withMessage("Name is required"),

    body("email")
        .trim()
        .isEmail()
        .withMessage("Enter a valid email"),

    body("course")
        .trim()
        .notEmpty()
        .withMessage("Course is required"),

    body("age")
        .isInt({ min: 1, max: 100 })
        .withMessage("Age must be between 1 and 100"),

    (req, res, next) => {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                errors: errors.array()
            });
        }

        next();
    }
];

// Validate student ID
const validateId = [
    param("id")
        .isInt({ min: 1 })
        .withMessage("Invalid student ID"),

    (req, res, next) => {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                errors: errors.array()
            });
        }

        next();
    }
];

// ===============================
// POST - Create Student
// ===============================

router.post("/", validateStudent, createStudent);

// ===============================
// GET - Get All Students
// ===============================

router.get("/", getAllStudents);

// ===============================
// GET - Get Student By ID
// ===============================

router.get("/:id", validateId, getStudentById);

// ===============================
// PUT - Update Student
// ===============================

router.put("/:id", validateId, validateStudent, updateStudent);

// ===============================
// DELETE - Delete Student
// ===============================

router.delete("/:id", validateId, deleteStudent);

module.exports = router;
