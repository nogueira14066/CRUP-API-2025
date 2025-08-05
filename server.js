const express = require('express')
const mongoose = require('mongoose')
const productRoute = require('./routes/productRoute')
const app = express()
require('dotenv').config()
const errorMiddleware = require('./middleware/errorMiddleare')
const cors = require('cors')

const MONGO_URI = process.env.MONGO_URI
const PORT = process.env.PORT
const FRONTEND = process.env.FRONTEND

var corsOptions = {
  origin: FRONTEND,
  optionsSuccessStatus: 200 // some legacy browsers (IE11, various SmartTVs) choke on 204
}

app.use(cors())

app.use(express.json());
app.use('/api/products', productRoute)




//routes
//CLIENT request(req) and NODE APP respond(res)
//app.get('/', (req, res) => {
  //  throw new Error('Fake error')
    // res.send("Hello NODE API")
//})

// app.get("/blog", (req, res) => {
//     res.send("Teste blog 2");
// })

app.use(errorMiddleware);

mongoose.connect(MONGO_URI)
.then(
    ()=>{
        console.log("Connected to MongoDB");
        app.listen(PORT, ()=> {
        console.log(`Node API is running is running on PORT ${PORT}`);
        })
        
    }).catch(
        (error)=> {
            console.log(error);
        }
    )



