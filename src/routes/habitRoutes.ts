import { Router } from 'express'

const router = Router()

router.get('/', (req, res) => {
  res.json({ message: 'habits' })
})

router.get('/:id', (req, res) => {
  res.json({ message: 'Got one habit' })
})

router.post('/:id', (req, res) => {
  res.json({ message: 'Created one habit' }).status(201)
})

router.delete('/:id', (req, res) => {
  res.json({ message: 'Deleted one habit' })
})

router.post('/:id/complete', (req, res) => {
  res.json({ message: 'Post Complete' })
})

export default router
