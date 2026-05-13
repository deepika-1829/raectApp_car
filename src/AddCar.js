import { useState,useEffect} from 'react';
import { useNavigate } from "react-router-dom";
import "./App.css";
import ViewCar from "./ViewCar";
const AddCar=()=>{
   let[car,setCar]=useState([]);
  let nav=useNavigate();
   let[id,setId]=useState("");
   let[name,setName]=useState("");
   let[model,setModel]=useState("");
   let[color,setColor]=useState("");
   let[year,setYear]=useState("");
   let[price,setPrice]=useState("");
   const handleid=(e)=>setId(e.target.value);
   const handlename=(e)=>setName(e.target.value);
   const handlemodel=(e)=>setModel(e.target.value);
   const handlecolor=(e)=>setColor(e.target.value);
   const handleyear=(e)=>setYear(e.target.value);
   const handleprice=(e)=>setPrice(e.target.value);
   const handleadd=()=>{
    let newcar = {

         id: id,
         car: name,
         car_model: model,
         car_color: color,
         car_model_year: year,
         price: price

      };

      let updatedCars = [newcar, ...car];

      setCar(updatedCars);

      localStorage.setItem("cars", JSON.stringify(updatedCars));

      console.log(updatedCars);
    nav("/viewcar");
   }

   

    return(<>

   <h1 className="title">Add New Car</h1>
   <input type="text" placeholder="Enter Id" onChange={handleid} />

<input type="text" placeholder="Enter Car Name" onChange={handlename} />

<input type="text" placeholder="Enter Model" onChange={handlemodel} />

<input type="text" placeholder="Enter Color" onChange={handlecolor} />

<input type="text" placeholder="Enter Year" onChange={handleyear} />

<input type="text" placeholder="Enter Price" onChange={handleprice} />


   <button onClick={handleadd}> ADD</button>


        
    

             
    
    </>)
}
export default AddCar;