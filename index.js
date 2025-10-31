
const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");
const express = require("express");
const cors=require ("cors")


//middle ware 
const app = express();
app.use(cors())
app.use(express.json());



const uri = "mongodb+srv://userPDB:tN7asnRR0DY1KO9z@cluster0.g6tkuix.mongodb.net/?appName=Cluster0";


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
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();

//add database related api
const studentDB = client.db("studentDB");
const studentCollection = studentDB.collection("student");

//get data form the database 
app.get("/student",async(req,res)=>{
    const cursor=studentCollection.find();
    const result=await cursor.toArray()
    res.send(result)
})

//put data into the database 
app.post("/student",async(req,res)=>{
    console.log("clint side hitting the sever ")
    const newUser=req.body;
    const result = await studentCollection.insertOne(newUser);
    res.send(result)


})


//delete data form the database 
app.delete("/student/:id", async (req,res)=>{
    const id=req.params.id;
     const query={_id:new ObjectId(id)}
     const result=await studentCollection.deleteOne(query)
     res.send(result)

})

//get specific data  from database for update 
app.get("/student/:id",async(req,res)=>{
    const id=req.params.id;
    const query={_id:new ObjectId(id)}
    const result=await studentCollection.findOne(query)
    res.send(result)
})


//update data to database by server
app.patch("/student/:id",async(req,res)=>{
    const id=req.params.id;
    const updateUser=req.body;
    const query={_id:new ObjectId(id)}
    const update={
        $set:{
            name:updateUser.name,
            email:updateUser.email,
        }
    }
    const result=await studentCollection.updateOne(query,update)
    
    res.send(result)
})













    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log(
      "Pinged your deployment. You successfully connected to MongoDB!"
    );
  } finally {
   
  }
}
run().catch(console.dir);













const port =3000;

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.listen(port, () => {
  console.log(`my port is running : ${port}`);
});


//tN7asnRR0DY1KO9z
//userPDB
