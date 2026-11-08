import app from './app.js'
import 'dotenv/config'

const PORT = process.env.PORT || 5000

app.get('/', (req, res) => {
   res.status(200).json({status: true, message: "connected"})
})  

app.listen(PORT ,() => {
    console.log(`server running on ${PORT}`);   
})