const mongoose = require("mongoose");
const Chat = require("./models/chat.js")
 

// connection to mongoose


main().then(()=>{
    console.log("connection done to Mongoose of database Whatsapp")
})
.catch((err)=>{
    console.log(err)
})
async function main(){
    await mongoose.connect("mongodb://127.0.0.1:27017/Whatsapp")
};

let allchats =[
    {from :"deepansh" ,
     to :"aashish",
     msg:"kal college aa jana",
     created : new Date()   
    },
       {from :"harsh" ,
     to :"aashish",
     msg:"aashish kahaki haio tu ",
     created : new Date()   
    },
       {from :"bob" ,
     to :"adam",
     msg:"love you brooo",
     created : new Date()   
    },
       {from :"mr shramm" ,
     to :"yadav ji",
     msg:"milk de janaaaa",
     created : new Date()   
    },
       {from :"roshannn" ,
     to :"malaa",
     msg:"kal aaa jana kuchh kammm hia ",
     created : new Date()   
    },

]

Chat.insertMany(allchats).then((res)=>
{
    
})

