const express = require("express");
const app = express();
const port = 5000;
const cors = require("cors");

app.use(express.json())
app.use(cors())


const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const uri = "mongodb+srv://mithunpriyan157official_db_user:Mp%40157157@cluster0.d46wy7s.mongodb.net/?appName=Cluster0";

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});



async function run() {

  try {

    await client.connect();
    const SinglePageCrud = client.db("singlePageCrud").collection("spcDB")

    app.get("/users", async (req,res)=>{
        try {
             const usersData = SinglePageCrud.find();
            const result = await usersData.toArray()
            res.status(200).json(result,{message:"Data Fetch Success"})
        } catch (error) {
            console.log("Fetch Error:", error)
            res.status(400).json({message:"Fetch Data failed"})
        }
       
    })

    app.post("/upload", async (req,res)=>{
        try {
            const userUpload = req.body;
            const result = await SinglePageCrud.insertOne(userUpload);
            res.status(201).json(result)
        } catch (error) {
             console.log("Upload Error:", error)
            res.status(400).json({message:"Upload Data failed"})
        }
    })

    app.delete("/delete/:id", async (req, res)=>{
        try {
            const id = req.params.id;
            const objectId = {_id: new ObjectId(id)};
            const updatedUser = await SinglePageCrud.deleteOne(objectId);
            res.status(200).json(updatedUser)
        } catch (error) {
             console.log("Delete Error:", error)
            res.status(400).json({message:"Delete Data failed"})
        }
    })

    app.patch("/update/:id", async (req, res)=>{
        try {
            const id = req.params.id;
            const objectId = {_id: new ObjectId(id)};
            const data = req.body;
            const updateData = {$set:{...data}}
            const updateIOption = {upsert: true};
            const updatedUser = await SinglePageCrud.updateOne(objectId, updateData, updateIOption )
            res.status(200).json(updatedUser)
        } catch (error) {
              console.log("Update Error:", error)
            res.status(400).json({message:"Update Data failed"})
        }
    })

    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // Ensures that the client will close when you finish/error
    //await client.close();
  }
}
run().catch(console.dir);

app.listen(port, (req,res)=>{
    console.log(`Server listening to Port ${port} in Development`)
})