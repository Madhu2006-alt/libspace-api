const jwt = require("jsonwebtoken")

const verifyToken=(req,res,next)=>{

let token=req.headers.authorization?.split(" ")[1]

if(token){

jwt.verify(token,process.env.JWT_SECRET,(err,decoded)=>{

if(decoded){
req.body.user=decoded.userID
next()
}else{
res.send("Invalid token")
}

})

}else{
res.send("Login first")
}

}

module.exports=verifyToken