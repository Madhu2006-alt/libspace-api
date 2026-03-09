const jwt = require("jsonwebtoken")
const bcrypt = require("bcrypt")
const UserModel = require("../models/user.model")

const register = async(req,res)=>{
try{

let {name,email,password} = req.body

bcrypt.hash(password,5,async(err,hash)=>{

let user = new UserModel({
name,
email,
password:hash
})

await user.save()

res.send("User Registered")

})

}catch(err){
res.send(err)
}
}

module.exports={register,login}
