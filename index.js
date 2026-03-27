

const express = require('express')
const postsRouter = require("./Routers/posts")
const checkTime = require("./middlewares/checkTime.js")
const errorHandler = require("./middlewares/errorHandler.js")
const notFound = require("./middlewares/notFound.js")
const app = express()
const port = 3000


app.use(checkTime)
app.use(express.json())
app.use(express.static('public'))

app.get('/', (req, res) => {
    res.send('Hello World!')
})

app.use("/posts", postsRouter)

app.use(errorHandler)

app.use(notFound)

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})
