    import express from 'express'
    import cors from 'cors'
    import 'dotenv/config'
    import connectDB from './config/db.js'
    import connectCloudinary from './config/cloudinary.js'
    import userRouter from './routes/usersRoutes.js'
    import productRouter from './routes/productRoutes.js'
    import cartRouter from './routes/cartRoutes.js'
    import orderRouter from './routes/orderRoutes.js'


    //APP CONFIG
    const app = express()
    const port = process.env.PORT 
    connectDB();
    connectCloudinary();


    //MIDDLEWARES
    app.use(cors())
    app.use(express.json())



    //APP ROUTES
    app.use('/api/user' , userRouter)
    app.use('/api/product' , productRouter)
    app.use('/api/cart' , cartRouter)
    app.use('/api/order' , orderRouter)


    //Api end point 
    app.get('/' , (req,res)=>{
        res.send("API working")
    })



    //Start Server
    app.listen(port , ()=>{
        console.log("Server is running at: ", port);
    })