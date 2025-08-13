import  {useState} from "react";
import axios from "axios";
import "./Signup.css"


const LINK ="http://localhost:5000/login"


const Login=()=>{
 
    // HandleChanges
    const handleChange=(e)=>{
       setFormData((prev)=>({...prev,[e.target.name]:e.target.value}));
    }

    // POST data
    const postData =async(e)=>{
         e.preventDefault();
        try{
       const res=await axios.post(LINK,formData);
       if(res.data==="ok"){
        alert("Login Successfully");
       }
       else if(res.data==="Input Field Required"){alert("Input Field Required")}
       else if(res.data==="User Not Found"){alert("User Not Found")}
        
       else if(res.data==="Invalid Credential"){alert("Invalid Credential")}
    }
        catch(error){
            console.log(error.message);
        }
    }


    const [formData,setFormData] = useState({name:"",password:""});

    return(<div>
        <form className="form">
        <input  placeholder="Name"     name="name"      value={formData.name}     onChange={handleChange} />
        <input  placeholder="Password" name="password"  value={formData.password} onChange={handleChange} />
        <button onClick={postData}>Log In </button>
        </form>
    </div>)
}



export default Login;