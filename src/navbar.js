import { Link } from "react-router-dom";
const navbar=()=>{

    return(<>
    
    <ol>
  <Link to="/Login"> <li> Login </li></Link>
  <Link to="/UpdateCar"> <li> Update Car </li></Link>
  <Link to="/SearchCar"> <li> Search Car </li></Link>
</ol>
    
    </>)
}
export default navbar;