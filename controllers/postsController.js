const connection = require('../data/db.js')

function index(req, res) {


    const sqlQuery = "SELECT * FROM blog.posts"
    connection.query(sqlQuery, (error, rows) => {
        if (error) return res.status(500).json({ error: "Database query failed" });
        res.json(rows)
    })



}
function show(req, res) {

    const id = req.params.id
    const sqlQuery = `SELECT * FROM posts WHERE id = ?`
    const relationsQuery = `
    SELECT tags.label
    FROM blog.post_tag
    JOIN tags
    ON tags.id = post_tag.tag_id
    WHERE post_id = ?
    `


    connection.query(sqlQuery, id, (error, results) => {
        if (error) { return res.status(500).json({ error: "Database query failed" }) };
        if (results.lenght === 0) { return res.status(404).json({ error: "Pagina non trovata" }) }
        const post = results[0]

        connection.query(relationsQuery, id, (error, results) => {
            if (error) { return res.status(500).json({ error: "Database query failed" }) };
            post.tags = results.map(tags => tags.label)

            res.json(post)
        })
    })




}
function store(req, res) {

    const { title, content, image } = req.body
    const sqlQuery = `INSERT INTO posts (title, content, image) VALUES (?, ?, ?)`

    connection.query(sqlQuery, [title, content, image], (error, results) => {
        if (error) { return res.status(500).json({ error: "Database query failed" }) };
        res.status(201)
        res.json({ id: results.insertId })
    })

}
function update(req, res) {

    const { id } = req.params
    const { title, content, image } = req.body
    const sqlQuery = `UPDATE posts SET title = ?, content = ?, image = ? WHERE id = ?`

    connection.query(sqlQuery, [title, content, image, id], (error, results) => {
        if (error) { return res.status(500).json({ error: "Database query failed" }) };
        res.json({ message: 'Post updated' })
    })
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