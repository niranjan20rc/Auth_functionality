import {useState }from "react";
import "./Signup.css"
import axios from "axios"

const LINK ="http://localhost:5000/signin"



const Signup=()=>{

    const [formData,setFormData]=useState({name:"",password:""});
 
    // POST DATA
    const postData=async(e)=>{
        e.preventDefault();
       
        try{
         const res = await axios.post(LINK,formData);
         if(res.data==="ok")
         {
            alert("Sign In Successfully");
         }
         else if(res.data==="Input Field Required")
         {
            alert("Input Field Required");
         }
         else if(res.data==="User Already Exist")
         {
            alert("User Already Exist");
         }

         setFormData({name:"",password:""})

        }
        catch(error){
         console.log(error.message);
        }
    }
   
    // Handle Changes
    const handleChanges=(e)=>{
       setFormData((prev)=>({...prev,[e.target.name]:e.target.value}));
    }

return(
<div>
   <form className="form">
    <input placeholder="Name" name="name" value={formData.name} onChange={handleChanges}/>
    <input placeholder="Password" name="password" value={formData.password} onChange={handleChanges}/>
    <button onClick={postData}>Sign Up</button>
   </form>

</div>)
}



export default Signup;