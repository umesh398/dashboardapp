import { useNavigate, useSearchParams } from "react-router-dom";
import { useState, useEffect } from "react";
import Header from "../components/Header";

function Inspection(){

const navigate = useNavigate()

const [searchParams] = useSearchParams()

const quotationId = searchParams.get("quotationId")

const [inspection,setInspection] = useState(null)

const [fee,setFee] = useState("")

useEffect(()=>{

const fetchInspection = async () => {

try{

const response = await fetch(`https://api.yoursite.com/inspection/${quotationId || "067c6dd7"}`)

const data = await response.json()

setInspection(data)

}catch(error){

console.error("API Error:",error)

}

}

fetchInspection()

},[quotationId])


if(!inspection){
return <div className="page">Loading...</div>
}

return(

<div className="page">

<div className="card">

<Header/>

<h2>Inspection Details</h2>

<p><b>Reference:</b> {inspection.id}</p>

<p><b>Date:</b> {inspection.date}</p>

<p><b>Location:</b> {inspection.location}</p>

<p><b>Vessel:</b> {inspection.vessel}</p>

<div className="recommended">
Recommended Fee: ${inspection.recommendedFee}
</div>

<input
type="number"
placeholder="Enter inspection fee"
value={fee}
onChange={(e)=>setFee(e.target.value)}
/>

<button
className="confirm"
onClick={()=>navigate("/terms",{state:{fee,inspection}})}
>
Confirm Availability
</button>

<button className="decline">
Decline
</button>

</div>

</div>

)

}

export default Inspection