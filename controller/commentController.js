const db = require("../utils/db");

const addComment = (req, res) => {

    const blogId = req.params.blogId;
    const { comment } = req.body;

    const query = `
        INSERT INTO comments(blogId, comment)
        VALUES (?, ?)
    `;

    db.execute(
        query,
        [blogId, comment],
        (err, result) => {

            if (err) {
                console.log(err);

                return res.status(500).json({
                    error: err.message
                });
            }

            res.status(201).json({
                message: "Comment added successfully",
                id: result.insertId
            });

        }
    );

};


const getComments = (req, res) => {

    const blogId = req.params.blogId;

    const query = `
        SELECT *
        FROM comments
        WHERE blogId = ?
        ORDER BY id DESC
    `;

    db.execute(
        query,
        [blogId],
        (err, result) => {

            if (err) {
                return res.status(500).json({
                    error: err.message
                });
            }

            res.json(result);

        }
    );

};


const deleteComment = (req, res) => {

    const id = req.params.id;

    const query = "DELETE FROM comments WHERE id = ?";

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
                message: "Comment deleted successfully"
            });

        }
    );

};


module.exports = {
    addComment,
    getComments,
    deleteComment
};