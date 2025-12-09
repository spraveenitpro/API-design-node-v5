import {Router} from 'express'

const router = Router()

router.get('/', (req,res) => {
    res.json({message: 'users'})
})

router.get('/:id', (req,res) => {
    res.json({message: 'got user'})
})

router.put('/:id', (req,res) => {
    res.json({message: 'User Updated!'})
})

router.delete('/:id', (req,res) => {
    res.json({message: 'User Deleted!'})
})

export default router