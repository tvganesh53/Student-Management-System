
const pool = require("../config/db");

// Register a new student
exports.createStudent = async (req, res) => {
    try {
        const { name, email, course, age } = req.body;

        if (!name || !email || !course || age === undefined) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        if (!Number.isInteger(Number(age)) ||
            Number(age) <= 0) {
            return res.status(400).json({
                message: "Age must be a positive integer"
            });
        }

        const [result] = await pool.execute(
            `INSERT INTO students (name, email, course, age)
             VALUES (?, ?, ?, ?)`,
            [
                name.trim(),
                email.trim(),
                course.trim(),
                Number(age)
            ]
        );

        res.status(201).json({
            message: "Student registered successfully",
            studentId: result.insertId
        });

    } catch (error) {
        if (error.code === "ER_DUP_ENTRY") {
            return res.status(409).json({
                message: "Email already exists"
            });
        }

        console.error(error);
        res.status(500).json({
            message: "Failed to register student"
        });
    }
};


// Get all students
exports.getAllStudents = async (req, res) => {
    try {
        const [students] = await pool.execute(
            "SELECT * FROM students ORDER BY id DESC"
        );

        res.status(200).json({
            count: students.length,
            students
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Failed to retrieve students"
        });
    }
};


// Get student by ID
exports.getStudentById = async (req, res) => {
    try {
        const [students] = await pool.execute(
            "SELECT * FROM students WHERE id = ?",
            [req.params.id]
        );

        if (students.length === 0) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json(students[0]);

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Failed to retrieve student"
        });
    }
};


// Update student
exports.updateStudent = async (req, res) => {
    try {
        const { name, email, course, age } = req.body;

        if (!name || !email || !course || age === undefined) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        if (!Number.isInteger(Number(age)) ||
            Number(age) <= 0) {
            return res.status(400).json({
                message: "Age must be a positive integer"
            });
        }

        const [result] = await pool.execute(
            `UPDATE students
             SET name = ?, email = ?, course = ?, age = ?
             WHERE id = ?`,
            [
                name.trim(),
                email.trim(),
                course.trim(),
                Number(age),
                req.params.id
            ]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            message: "Student updated successfully"
        });

    } catch (error) {
        if (error.code === "ER_DUP_ENTRY") {
            return res.status(409).json({
                message: "Email already exists"
            });
        }

        console.error(error);
        res.status(500).json({
            message: "Failed to update student"
        });
    }
};


// Delete student
exports.deleteStudent = async (req, res) => {
    try {
        const [result] = await pool.execute(
            "DELETE FROM students WHERE id = ?",
            [req.params.id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            message: "Student deleted successfully"
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Failed to delete student"
        });
    }
};
