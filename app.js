const express = require("express");
const cookieparser = require("cookie-parser")
const bcrypt = require('bcrypt')

const app = express();
app.use(cookieparser())



async function run() {
    const password = "12kakaalla";
    const hashed = await bcrypt.hash(password, 10);
    console.log("Hashed Password:", hashed);
}

run();






app.get('/', function(req,res){
    bcrypt.genSalt(10, function(err,salt) {
        bcrypt.hash("paolopaolo" , salt , function(err,hash){
            console.log(bcrypt.hash);
            
        })
    })
});


app.get('/read', function(req,res){
    console.log(res.cookie);
    
    res.send("done read page")

});


app.listen(3000);