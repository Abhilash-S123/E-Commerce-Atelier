import express from 'express'
import auth from '../middlewares/auth.js'
import { authourize } from '../middlewares/authourize.js'
import { getOrderById, updateStatusById, addOrder } from '../controllers/orderControllers.js'


const orderRouter = express.Router()

orderRouter.post('/productorder',addOrder)
orderRouter.get('/productorder/:id',getOrderById)
orderRouter.put('/updateorder',updateStatusById)


export default orderRouter
    