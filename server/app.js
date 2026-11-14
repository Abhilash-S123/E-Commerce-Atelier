import express from "express"
import adminRouter from './routes/adminRoute.js'
import userRouter from './routes/userRoute.js'

const app = express()

app.use(express.json())


app.get('/', (req, res) => {
   res.status(200).json({status: true, message: "connected"})
})  

app.use('/api/user', userRouter)
app.use('/api/admin', adminRouter)

export default app;