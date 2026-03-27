const connection = require('../data/db.js')

function index(req, res) {


    const sqlQuery = "SELECT * FROM blog.posts"
    connection.query(sqlQuery, (error, results) => {
        if (error) return res.status(500).json({ error: "Database query failed" });
        res.json(results)
    })


}
function show(req, res) {

    const id = req.params.id
    const sqlQuery = "SELECT * FROM posts WHERE id = ?"
    connection.query(sqlQuery, id, (error, results) => {
        if (error) return res.status(500).json({ error: "Database query failed" });
        res.json(results)
    })

}
function store(req, res) {


    const newId = posts[posts.length - 1].id + 1

    const newPost = {
        "id": newId,
        "title": req.body.title,
        "content": req.body.content,
        "image": req.body.image,
        "tags": req.body.tags
    }

    posts.push(newPost)
    console.log(posts)
    res.json(newPost)
}
function update(req, res) {
    res.json(posts)
}
function modify(req, res) {


    const id = req.params.id
    const post = posts.find(post => post.id == id)

    post.title = req.body.title
    post.content = req.body.content
    post.image = req.body.image
    post.tags = req.body.tags
    res.json(post)
    console.log(posts)
}
function destroy(req, res) {

    const { id } = req.params
    const sqlQuery = "DELETE FROM posts WHERE id = ?"

    connection.query(sqlQuery, [id], (error) => {
        if (error) return res.status(500).json({ error: "Failed to delete post" })
        res.sendStatus(204)
    })


}

const control = { index, show, store, update, modify, destroy }

module.exports = control