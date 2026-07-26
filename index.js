const express = require("express");

const app = express();
const path = require("path");
const mongoose = require("mongoose");
const Chat = require("./models/chat.js")
const init = require("./init.js")
const methodOverride = require("method-override");

//path connecttt
app.set("views" ,path.join(__dirname ,"views"));
app.set("view engine" ,"ejs");
app.use(express.static(path.join(__dirname ,"public") ))
app.use(express.urlencoded({extended:true}));

app.use(methodOverride("_method"));


 




app.listen(8080 , ()=>{
    console.log("server is listinggggg and starttttt-----")

});

app.get("/" ,(req ,res)=>{
    res.send("done workingggggggggg----------------")
})
 // all chats route
app.get("/chats",   async (req ,res)=>{
    let chats =  await Chat.find();
    res.render("index" ,{chats})
});


// new route
app.get("/chats/new" ,(req ,res)=>{
    res.render("new")

})

// create route

app.post("/chats" ,(req ,res)=>{
    let {from ,to ,msg} = req.body;
    let newchat =  new Chat({
        from:from,
        to :to,
        msg:msg,
        created :new Date(),

    });
    newchat.save().then((res)=>{
        console.log("chat saved")
    })
    .catch((err)=>{
        console.log("err")

    })
    res.redirect("/chats");
}) 

//edit route
app.get("/chats/:id/edit" , async( req , res)=>{
    let {id} = req.params;
    let chat= await Chat.findById(id);
    res.render("edit.ejs" ,{chat})
})

// update route

app.put("/chats/:id" ,async(req,res)=>{
    let {id} = req.params;
    id = id.trim();
    console.log(id);
    let {msg :newmsg} = req.body;
    console.log(newmsg)

    let updatechat =  await Chat.findByIdAndUpdate(id,{msg : newmsg} ,{ runValidators:true ,new :true})
res.redirect("/chats")

})

// delete route

app.delete("/chats/:id" , async(req ,res)=>{
    let {id} = req.params;
    let chatdeleted = await Chat.findByIdAndDelete(id) ;
    res.redirect("/chats")
    console.log(chatdeleted);
  

})
  