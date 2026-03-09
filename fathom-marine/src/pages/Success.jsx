import { useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import Header from "../components/Header";

function Success(){

const location = useLocation()

const inspection = location.state?.inspection
const fee = location.state?.fee

const [data,setData] = useState(null)

useEffect(()=>{

const fetchConfirmation = async () => {

try{

const response = await fetch(`https://api.yoursite.com/inspection/${inspection?.id}`)

const result = await response.json()

setData(result)

}catch(error){

console.error("API Error:",error)

}

}

if(inspection?.id){
fetchConfirmation()
}

},[inspection])


return(

<div className="page">

<div className="card">

<Header/>

<h2>CONFIRMED</h2>

<p><b>Reference:</b> {data?.id || inspection?.id}</p>

<p><b>Vessel:</b> {data?.vessel || inspection?.vessel}</p>

<p><b>Location:</b> {data?.location || inspection?.location}</p>

<p><b>Date:</b> {data?.date || inspection?.date}</p>

<p>Fee agreed: <b>${data?.fee || fee}</b></p>

<p>You can close this window.</p>

</div>

</div>

)

}

export default Success