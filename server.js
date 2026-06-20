const express = require("express")

const app = express()
const userRoutes = require("./routes/studentRoutes")
app.use(express.json())

app.use("/api/v4",userRoutes)

app.listen(5000,()=>{
    console.log("Hey baby, Im listening at 5000")
})