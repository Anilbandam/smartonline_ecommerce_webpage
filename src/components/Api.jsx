import axios from 'axios'
import '../css/Api.css'
import { useEffect,useState } from 'react'
function Api(){
    let [data,setData]=useState([])
    useEffect(()=>{
      let url="http://127.0.0.1:8000/products/product"
      axios.get(url).then((resp)=>{
        console.log(resp)
        setData(resp.data.results)}).catch((err)=>{
            console.log(err)
    
      })
},[])

   
    return(
     
      <div>
       {
        data.map((obj)=>{
             return    <div key={obj.prdno}>
          <p>{obj.prdname}</p>
            <p>{obj.price}</p>
            <div className='imgsrc'>
             <img
                src={`http://127.0.0.1:8000${obj.picture}`}>

                </img>
                </div>
            </div>
        
        })
       }
        </div>
    );
}
export default Api