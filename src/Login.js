import { useState } from "react";
import "./App.css";
import { useNavigate } from "react-router-dom";
 
const Login = () => {
  let [username, setUsername] = useState();
  let [password, setPassword] = useState();
  let nav=useNavigate();
 
  function handleuserName(e) {
    setUsername(e.target.value);
  }
  function handlePassword(e) {
    setPassword(e.target.value);
  }
  function handleLogin() {
    if (username === "admin" && password === "admin") {
         localStorage.setItem("username", username);
      nav("/addcar",
      
      )
    } else {
      alert("Login failed");
    }
  }
  
 
  return (
    <div className="d1">
      <h1>Login</h1>
      <input type="text" placeholder="Enter username" onChange={handleuserName} /> <br />
      <input type="password" placeholder="Enter password" onChange={handlePassword} />
      <br />
      <button onClick={handleLogin}>Login</button>
    
      <br />
    </div>
  );
}
 
export default Login;