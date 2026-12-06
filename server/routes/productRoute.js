import express from 'express'
import { addProduct, getAllProduct } from '../controllers/productController.js'
import auth from '../middlewares/auth.js'
import { authourize } from '../middlewares/authourize.js'

const productRouter = express.Router()

productRouter.get('/all', getAllProduct)
productRouter.post('/add', auth, authourize("admin"), addProduct)

export default productRouter 