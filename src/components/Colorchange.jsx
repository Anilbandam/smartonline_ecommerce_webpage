import { useState } from "react";
function Colorchange(){
    let [color,setColor]=useState("white")
    let colors=(event)=>{
        setColor(event.target.value)
            
            // document.body.style.backgroundColor=event.target.value
        }
    
        
    
    return(
        
            
        
    <body style={{backgroundColor:color}}>
        
    
            <select name="" id="" onChange={colors}>
                <option value="Green">Green</option>
                <option value="Red">Red</option>
            </select>
         </body>
      
    )
    ;
}
export default Colorchange