import express from "express"
import userRouter from './routes/userRoute.js'
import { errorHandler } from "./middlewares/errorMiddleware.js"
import productRouter from "./routes/productRoute.js"
import orderRouter from "./routes/orderRouter.js"
import cors from 'cors'

const app = express()

app.use(express.json())
app.use(cors({
   origin: "http://localhost:5173"
}))


app.get('/', (req, res) => {
   res.status(200).json({status: true, message: "connected"})
})  

app.use('/api/user', userRouter)
app.use('/api/product', productRouter)
app.use('/api/order', orderRouter)

app.use(errorHandler)


export default app;
