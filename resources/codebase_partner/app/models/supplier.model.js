const mysql = require("mysql2");

module.exports = function (dbConfig) {
    const connection = mysql.createConnection(dbConfig);

    connection.connect((err) => {
        if (err) throw err;
        console.log("✅ Connected to DB");
    });

    const Student = function (student) {
        this.id = student.id;
        this.name = student.name;
        this.city = student.city;
        this.email = student.email;
        this.phone = student.phone;
    };

    // CREATE
    Student.create = (newStudent, result) => {
        connection.query(
            "INSERT INTO student_details (name, city, email, phone) VALUES (?, ?, ?, ?)",
            [newStudent.name, newStudent.city, newStudent.email, newStudent.phone],
            (err, res) => {
                if (err) return result(err, null);
                result(null, { id: res.insertId, ...newStudent });
            }
        );
    };

    // READ ALL
    Student.getAll = (result) => {
        connection.query(
            "SELECT * FROM student_details",
            (err, res) => {
                if (err) return result(err, null);
                result(null, res);
            }
        );
    };

    // READ BY ID
    Student.findById = (id, result) => {
        connection.query(
            "SELECT * FROM student_details WHERE id = ?",
            [id],
            (err, res) => {
                if (err) return result(err, null);
                if (res.length) return result(null, res[0]);
                result({ kind: "not_found" }, null);
            }
        );
    };

    // UPDATE
    Student.updateById = (id, student, result) => {
        connection.query(
            "UPDATE student_details SET name=?, city=?, email=?, phone=? WHERE id=?",
            [student.name, student.city, student.email, student.phone, id],
            (err, res) => {
                if (err) return result(err, null);
                if (res.affectedRows === 0)
                    return result({ kind: "not_found" }, null);

                result(null, { id, ...student });
            }
        );
    };

    // DELETE ONE
    Student.delete = (id, result) => {
        connection.query(
            "DELETE FROM student_details WHERE id = ?",
            [id],
            (err, res) => {
                if (err) return result(err, null);
                if (res.affectedRows === 0)
                    return result({ kind: "not_found" }, null);

                result(null, res);
            }
        );
    };

    // DELETE ALL
    Student.removeAll = (result) => {
        connection.query(
            "DELETE FROM student_details",
            (err, res) => {
                if (err) return result(err, null);
                result(null, res);
            }
        );
    };

    return Student;
};

