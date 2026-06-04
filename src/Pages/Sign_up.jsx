import { useContext, useState } from "react"
import BottomWarning from "../components/BottomWarning"
import Button from "../components/Button"
import Header from "../components/Header"
import InputBox from "../components/InputBox"
import SubHead from "../components/SubHead"
import axios from 'axios'
import { useNavigate } from "react-router-dom"
import { UserContext } from "../UserContext"

const Sign_up = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [username, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const { setFirstName: setContextFirstName } = useContext(UserContext);
  
  return (
    <div className="flex justify-center items-center w-full h-screen p-0 m-0 bg-transparent">
        <div className="w-92 h-120 flex flex-col justify-center items-center shadow-sm ">

            <Header header={"Sign Up"}/>
            <SubHead label={"Enter your information to create an account"}/>
            <InputBox onChange={(e)=> setFirstName(e.target.value) } InputHead={"First Name"} placeholder={"John"} />
            <InputBox onChange={(e)=> setLastName(e.target.value)} InputHead={"Last Name"} placeholder={"Doe"} />
            <InputBox onChange={(e)=> setUserName(e.target.value)} InputHead={"Email"} placeholder={"Email"} />
            <InputBox onChange={(e)=> setPassword(e.target.value)} InputHead={"Password"} placeholder={"123456"} />
            <Button onClick={async ()=> {
              try {
                const response = await axios.post("http://localhost:3000/api/v1/user/signup",{
                    firstName,
                    lastName,
                    username,
                    password
                  })
                  localStorage.setItem('token', response.data.token);
                  localStorage.setItem('username', firstName);
                  setContextFirstName(firstName);
                  navigate("/dashboard")
              } catch (error) {
                console.error("Sign up failed:", error);
                alert(error.response?.data?.message || "Sign up failed");
              }
            }} button={"Sign Up"} />
            <BottomWarning bottomLineText={"Already have an account?"} LinkTo={"Sign in"} to={"/signin"} />
    
        </div>

      
    </div>
  )
}

export default Sign_up
