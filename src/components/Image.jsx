import hero from "../assets/hero.png";
import { useEffect,useState } from "react";

function Image(){
    let [data,setData]=useState()
    useEffect(()=>{
console.log("it is mouted")
return(()=>{
  console.log("it is unmouted")  
})
    },[data])
return(
    <div><img src={hero} alt="" />
    <input type="text" name="" id="" onChange={(event)=>setData(event.target.value)} />
    <p>{data}</p>
    </div>
);
}
export default Image;