import express from 'express'
import { addProduct, getAllProduct, getProductById, deleteProductById, updateProductById } from '../controllers/productController.js'
import auth from '../middlewares/auth.js'
import { authourize } from '../middlewares/authourize.js'

const productRouter = express.Router()

productRouter.get('/all', getAllProduct)
productRouter.get('/add/:id', getProductById)
productRouter.post('/add', auth, authourize("admin"), addProduct)
productRouter.delete('/delete/:id', auth, authourize("admin"), deleteProductById)
productRouter.put('update/:id', auth, authourize("admin"), updateProductById)

export default productRouter 