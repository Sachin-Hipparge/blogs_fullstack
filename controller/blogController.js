const db = require("../utils/db");

const createBlog = (req, res) => {

    const { title, author, content } = req.body;

    const query = `
        INSERT INTO blogs(title, author, content)
        VALUES (?, ?, ?)
    `;

    db.execute(
        query,
        [title, author, content],
        (err, result) => {

            if (err) {
                console.log(err);
                return res.status(500).json({
                    error: err.message
                });
            }

            res.status(201).json({
                message: "Blog created successfully",
                id: result.insertId
            });

        }
    );
};


const getBlogs = (req, res) => {

    const query = "SELECT * FROM blogs ORDER BY id DESC";

    db.execute(query, (err, result) => {

        if (err) {
            return res.status(500).json({
                error: err.message
            });
        }

        res.json(result);

    });

};


const deleteBlog = (req, res) => {

    const id = req.params.id;

    const query = "DELETE FROM blogs WHERE id = ?";

    db.execute(
        query,
        [id],
        (err, result) => {

            if (err) {
                return res.status(500).json({
                    error: err.message
                });
            }

            res.json({
                message: "Blog deleted successfully"
            });

        }
    );

};


module.exports = {
    createBlog,
    getBlogs,
    deleteBlog
};