
import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import connectDB from './config/mongodb.js'
import connectCloudinary from './config/cloudinary.js'
import userRouter from './routes/userRoute.js'
import productRouter from './routes/productRoute.js'
import cartRouter from './routes/cartRoute.js'
import orderRouter from './routes/orderRoute.js'

//App config
const app = express()
const port = process.env.PORT || 4000
const start = async() => {
    try {
        await connectDB()
        connectCloudinary()
        app.listen(port, () => console.log('Server started on port: '+port))
    } catch(err){
        console.error('Startup failed: ', err)
        process.exit(1)
    }
}
start()
// connectDB()
// connectCloudinary()

//middlewares
app.use(express.json())
app.use(cors())

//API endpoints
app.use('/api/user', userRouter)
app.use('/api/product', productRouter)
app.use('/api/cart', cartRouter)
app.use('/api/order', orderRouter)


app.listen(port, () => console.log('Server started on port: '+port))