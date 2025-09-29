const express=require("express");
const app=express();
const mongoose=require("mongoose")
const Restaurants=require("./models/restaurantsmodel")



app.use(express.json());

// connet mongoDB
main().catch(err => console.log(err));
async function main() {
    await mongoose.connect("mongodb+srv://Assignment13:Assignment13@cluster0.a4bgdj2.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0")
    console.log("Conneted Mongodb Atlas")
}

app.post("/",async(req,res)=>{
    try {
        await Restaurants(req.body).save()
        res.json({massage: "resturants added successfully"})
    } catch (error) {
       console.log(error) 
    }
})


app.get("/Queries1",async(req,res)=>{
    try {
        const getrestaurants=await Restaurants.find()
        res.json(getrestaurants)
    } catch (error) {
        console.log(error)
    }
})
app.get("/Queries2",async(req,res)=>{
    try {
        const queries2=await Restaurants.find({},{"restaurant_id":1, "name":1, "borough":1 ,"cuisine":1})
        res.json(queries2)
    } catch (error) {
       console.log(error) 
    }
})
app.get("/Queries3",async(req,res)=>{
try {
    const queries3=await Restaurants.find({},{"restaurant_id":1, "name":1, "borough" :1, "cuisine":1,"_id":0})
    res.json(queries3)
} catch (error) {
    console.log(error)
}
})

app.get("/Queries4",async(req,res)=>{
    try {
          const queries4=await Restaurants.find({},{"restaurant_id":1, "name":1, "borough":1, "address.zipcode":1, "_id":0});
          res.json(queries4);
    } catch (error) {
      console.log(error)  
    }

})
app.get("/Queries5",async(req,res)=>{
    try {
        const queries5=await Restaurants.find({},{"address.street":1})
        res.json(queries5)
    } catch (error) {
        console.log(error)
    }
})


app.listen(1313,()=>{
    console.log("server running at localhost:1313")
})