import { useState,useRef} from 'react';
import '../css/Todolist.css'
function Todolist(){
    let [x,setX]=useState([]);
    let itemref=useRef();
    let Todo=()=>{
        let item=itemref.current.value;
        setX([...x,item])


    }
    let delete1=(idx)=>{
        let filterlist=x.filter((j,k)=>{
            return k!=idx;
        })
       setX(filterlist)
    }
return(
    <div className="Maindiv">
        <div className="frist">
            <input type="text" ref={itemref} name="" id="" />
            <button onClick={Todo}>Add</button>
            <hr />
        </div>
        <div className="second">
          { x.map((i,idx)=>{
            return <div className='subsecond'><p>{i}</p>

             <button onClick={()=>delete1(idx)}  className='delete'>-</button></div>
           

           })
        }
        </div>
    </div>
)
}
export default Todolist;
