import Login from "./Login";
import AddCar from "./AddCar";
import UpdateCar from "./UpdateCar";
import SearchCar from "./SearchCar";
import { Routes, Route } from "react-router-dom";
import ViewCar from "./ViewCar";
const routing=()=>{


    return(<>
    <Routes>

<Route path="/Login" element={<Login/>}/>
<Route path="/Addcar" element={<AddCar/>}/>
<Route path="/UpdateCar" element={<UpdateCar/>}/>
<Route path="/SearchCar" element={<SearchCar/>}/>
<Route path="/viewcar" element={<ViewCar/>}/>



  </Routes>
    
    
    </>)
}
export default routing;