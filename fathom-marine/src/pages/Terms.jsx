import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import Header from "../components/Header";

function Terms(){

const navigate = useNavigate()
const location = useLocation()

const inspection = location.state?.inspection
const fee = location.state?.fee

const [accepted,setAccepted] = useState(false)

const confirm = async ()=>{

if(!accepted){
alert("Please accept terms")
return
}

try{

const response = await fetch("https://api.yoursite.com/inspection/confirm",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
inspectionId: inspection?.id,
fee: fee
})
})

const data = await response.json()

if(response.ok){
navigate("/success",{state:{inspection,fee}})
}

}catch(error){
console.error("API Error:",error)
}

}

return(

<div className="page">

<div className="card">

<Header/>

<h2>Confirm Inspection</h2>

<p><b>Vessel:</b> {inspection?.vessel}</p>

<p><b>Location:</b> {inspection?.location}</p>

<p><b>Date:</b> {inspection?.date}</p>

<p><b>Your Fee:</b> ${fee}</p>

<label>

<input
type="checkbox"
onChange={()=>setAccepted(!accepted)}
/>

I accept the terms

</label>

<button
className="confirm"
onClick={confirm}
>
YES
</button>

<button
className="decline"
onClick={()=>navigate("/")}
>
NO
</button>

</div>

</div>

)

}

export default Terms