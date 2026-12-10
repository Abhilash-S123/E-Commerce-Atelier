import express from 'express'
import auth from '../middlewares/auth.js'
import { authourize } from '../middlewares/authourize.js'
import { getOrderById, updateStatusById, addOrder } from '../controllers/orderControllers.js'


const orderRouter = express.Router()

orderRouter.post('/productorder', auth, authourize('admin'), addOrder)
orderRouter.get('/productorder/:id', auth, getOrderById)
orderRouter.put('/updateorder', auth, authourize('admin'), updateStatusById)


export default orderRouter
    