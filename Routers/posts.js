const express = require('express')
const router = express.Router()
const postsControll = require('../controllers/postsController')

router.get('/', postsControll.index)

router.get('/:id', postsControll.show)

router.post('/', postsControll.store)

router.put('/:id', postsControll.update)

router.patch('/:id', postsControll.modify)

router.delete('/:id', postsControll.destroy)

module.exports = router;