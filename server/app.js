import express from "express"
import userRouter from './routes/userRoute.js'
import { errorHandler } from "./middlewares/errorMiddleware.js"
import productRouter from "./routes/productRoute.js"

const app = express()

app.use(express.json())


app.get('/', (req, res) => {
   res.status(200).json({status: true, message: "connected"})
})  

app.use('/api/user', userRouter)
app.use('/api/product', productRouter)

app.use(errorHandler)


export default app;
