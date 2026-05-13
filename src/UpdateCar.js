import {useState,useEffect} from "react";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";
const UpdateCar=()=>{
 let [id, setId] = useState("");
    let [price, setPrice] = useState("");
    let nav = useNavigate();
    const handlePrice=(e)=>setPrice(e.target.value);
    const handleUpdate = () => {

     let data = JSON.parse(localStorage.getItem("cars")) || [];

    let updatedCars = data.map((c) => {

         if (String(c.id) === String(id)) {
            console.log("MATCH FOUND:", c); 

            return {
                ...c,
                price: price
            }

        }

        return c;

    });

    localStorage.setItem("cars", JSON.stringify(updatedCars));

    nav("/viewcar");

}

    return(<>
     <input type="text" placeholder="Enter Id" onChange={(e)=>setId(e.target.value)}/>
    <input type="text" placeholder="enter new price" onChange={handlePrice}/>
    <button onClick={handleUpdate}> update</button>
    <h1> update car </h1>
    
    
    </>)
}
export default UpdateCar;