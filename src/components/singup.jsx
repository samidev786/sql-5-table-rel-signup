import { useState } from "react"
import { supabase } from "../../config/supabase-config";

export const Signup = () => {
    let [name,setName] = useState("")
    let [email,setEmail] = useState("")
    let [password,setPassword] = useState("")
    let [phone,setPhone] = useState("")
    const SignupFunc = async() => {
        // first check if user already exists 
        let {data:existingUser,error} = await supabase.from("customers").select("id").eq("email",email).maybeSingle()
        if(existingUser){
            console.log(existingUser)
            alert("user already exists");
            return;
        }else{
        if (!name || !email || !password || !phone) return;
        let {data,error} = await supabase.from("customers").insert([{name,email,password,phone}]);
        if(error){
          console.log(error)
        }
        if(data){
          console.log(data)
          alert("user registered success")
        }
    }

    }
    return (
        <div>
            <h1>Signup</h1>
            <input type="text" placeholder="name" onChange={(e)=>setName(e.target.value)}/>
            <input type="text" placeholder="email" onChange={(e)=>setEmail(e.target.value)}/>
            <input type="text" placeholder="password" onChange={(e)=>setPassword(e.target.value)}/>
            <input type="text" placeholder="phone" onChange={(e)=>setPhone(e.target.value)}/>
            <button onClick={SignupFunc}>Signup</button>
        </div>
    )
}