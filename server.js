const express = require('express')

const app = express()

//routes
//CLIENT request(req) and NODE APP respond(res)
app.get('/', (req, res) => {
    res.send("Hello NODE API")
})

app.listen(3000, ()=> {
    console.log("Node API is running is running on PORT 3000");
    
})