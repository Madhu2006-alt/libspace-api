const BookModel = require("../models/book.model")

const addBook=async(req,res)=>{
try{

let book=new BookModel(req.body)
await book.save()

res.send("Book added")

}catch(err){
res.send(err)
}
}

module.exports={addBook}