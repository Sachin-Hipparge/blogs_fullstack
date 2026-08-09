document.addEventListener("DOMContentLoaded", () => {

    document
        .getElementById("blogForm")
        .addEventListener("submit", createBlog);

    getBlogs();

});


/* =========================
   CREATE BLOG
========================= */

async function createBlog(event) {

    event.preventDefault();

    const title = document
        .getElementById("title")
        .value;

    const author = document
        .getElementById("author")
        .value;

    const content = document
        .getElementById("content")
        .value;


    try {

        const response = await fetch("/blogs", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                title: title,
                author: author,
                content: content
            })

        });


        const data = await response.json();

        console.log(data);


        document
            .getElementById("message")
            .innerText = "Blog created successfully!";


        document
            .getElementById("blogForm")
            .reset();


        getBlogs();


    } catch (error) {

        console.log(error);

        document
            .getElementById("message")
            .innerText = "Something went wrong.";

    }

}


/* =========================
   GET BLOGS
========================= */

async function getBlogs() {

    try {

        const response = await fetch("/blogs");

        const blogs = await response.json();

        const blogsContainer =
            document.getElementById("blogs");


        blogsContainer.innerHTML = "";


        blogs.forEach(blog => {

            const blogElement =
                document.createElement("div");

            blogElement.className = "blog";


            blogElement.innerHTML = `

                <h2>${blog.title}</h2>

                <div class="author">
                    Author - ${blog.author}
                </div>

                <div class="content">
                    ${blog.content}
                </div>

                <button
                    class="delete-blog"
                    onclick="deleteBlog(${blog.id})"
                >
                    Delete Blog
                </button>

                <div class="comments">

                    <h3>Comments</h3>

                    <div id="comments-${blog.id}">
                        Loading comments...
                    </div>

                    <div class="comment-input">

                        <input
                            type="text"
                            id="comment-${blog.id}"
                            placeholder="Write a comment"
                        >

                        <button
                            onclick="addComment(${blog.id})"
                        >
                            ➤
                        </button>

                    </div>

                </div>

            `;


            blogsContainer.appendChild(blogElement);


            getComments(blog.id);

        });


    } catch (error) {

        console.log(error);

    }

}


/* =========================
   DELETE BLOG
========================= */

async function deleteBlog(id) {

    try {

        await fetch(`/blogs/${id}`, {

            method: "DELETE"

        });


        getBlogs();

    } catch (error) {

        console.log(error);

    }

}


/* =========================
   ADD COMMENT
========================= */

async function addComment(blogId) {

    const input =
        document.getElementById(`comment-${blogId}`);


    const comment = input.value.trim();


    if (!comment) {
        return;
    }


    try {

        await fetch(`/comments/${blogId}`, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                comment: comment
            })

        });


        input.value = "";


        getComments(blogId);


    } catch (error) {

        console.log(error);

    }

}


/* =========================
   GET COMMENTS
========================= */

async function getComments(blogId) {

    try {

        const response =
            await fetch(`/comments/${blogId}`);


        const comments =
            await response.json();


        const commentsContainer =
            document.getElementById(
                `comments-${blogId}`
            );


        commentsContainer.innerHTML = "";


        comments.forEach(comment => {

            const commentElement =
                document.createElement("div");


            commentElement.className = "comment";


            commentElement.innerHTML = `

                ${comment.comment}

                <button
                    class="delete-comment"
                    onclick="deleteComment(${comment.id}, ${blogId})"
                >
                    Delete
                </button>

            `;


            commentsContainer.appendChild(
                commentElement
            );

        });


    } catch (error) {

        console.log(error);

    }

}


/* =========================
   DELETE COMMENT
========================= */

async function deleteComment(commentId, blogId) {

    try {

        await fetch(`/comments/${commentId}`, {

            method: "DELETE"

        });


        getComments(blogId);

    } catch (error) {

        console.log(error);

    }

}