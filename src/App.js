import Login from "./Login";
import AddCar from "./AddCar";
import UpdateCar from "./UpdateCar";
import SearchCar from "./SearchCar";
import {Link} from "react-router-dom";
import {useState,useEffect} from "react";
import Routing from "./routing";
import Navbar from "./navbar";


import { Route, Routes } from "react-router-dom";

const App=()=>{
 

   


  return(<>

 <Navbar/>
<Routing />


  
  
  </>)
}
export default App;