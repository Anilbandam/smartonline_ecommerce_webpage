import { useState } from "react";
import '../css/Count.css'
function Count(){
    let [x,setX]=useState(0);
    let quantity=(event)=>{
        if (event.target.innerText=='+')
             setX(prev => prev + 1);
        if (event.target.innerText=='-')
            if(x>0){
             setX(prev => prev - 1);
            }
    }
    return(
        <div className="mainpage">
        <button className="btn" onClick={quantity}>-</button>
        <input type="text" value={x} />
        <button className="btn" onClick={quantity}>+</button>
        </div>
    )
    
}
export default Count