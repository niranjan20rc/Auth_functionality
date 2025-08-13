import mongoose  from "mongoose"


const auth_schema = new mongoose.Schema({
    name:{type:String,required:true,unique:true},
    password:{type:String,required:true}
})

const auth_db =  new mongoose.model("auth_db",auth_schema);

export default auth_db; 