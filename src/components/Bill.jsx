
// import { useLocation } from "react-router-dom";

// function Bill() {

//     let location = useLocation();

//     let orderdata = location.state?.orderdata;

//     if (!orderdata) {
//         return <h2>Order details not available</h2>;
//     }

//     return (
//         <div className="bill">

//             <h1>Vegetable Menu</h1>
//             <h2>Customer Bill</h2>

//             {orderdata.map((item, index) => (

//                 <div key={index}>

//                     <p>Product: {item.product}</p>

//                     <p>Quantity: {item.quantity}</p>

//                     <p>Amount: ₹{item.amount}</p>

//                     <hr />

//                 </div>

//             ))}

//             <button onClick={() => window.print()}>
//                 Print Bill
//             </button>

//         </div>
//     );
// }

// export default Bill;
