const express = require("express")
const cors = require("cors")
const bodyParser = require("body-parser")

const inspections = require("./data")

const app = express()

app.use(cors())
app.use(bodyParser.json())

// GET inspection details
app.get("/inspection/:id",(req,res)=>{

const id = req.params.id

const inspection = inspections.find(i => i.id === id)

if(!inspection){
return res.status(404).json({message:"Inspection not found"})
}

res.json(inspection)

})


// Confirm inspection
app.post("/inspection/confirm",(req,res)=>{

const { inspectionId, fee } = req.body

const inspection = inspections.find(i => i.id === inspectionId)

if(!inspection){
return res.status(404).json({message:"Inspection not found"})
}

inspection.fee = fee
inspection.status = "confirmed"

res.json({
message:"Inspection confirmed",
inspection
})

})


app.listen(5000,()=>{
console.log("Server running on port 5000")
})