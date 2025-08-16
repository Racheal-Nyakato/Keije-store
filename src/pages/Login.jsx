
import { useState, useEffect} from "react";
import { useNavigate } from "react-router-dom";
import { TextInput, Button, PasswordInput} from '@mantine/core';


function Login(){
    const [formData, setFormData] = useState({ email: "", password: "" });
    const [error, setError] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
    const savedUser = localStorage.getItem("user");
    const isLoggedIn = localStorage.getItem("isLoggedIn");

   
    if (isLoggedIn === "true") {
      navigate("/products");
      return;
    }
    
    if (!savedUser) {
      navigate("/signup");
    }
  }, [navigate]);

    function handleChange (event, field){ 
        setFormData(prev =>({
            ...prev,
            [field]: event.target.value,
        }))}
    
        
    function handleSubmit(event){
        event.preventDefault();
        const savedUser = JSON.parse(localStorage.getItem("user"));
        if (!savedUser){
            navigate("/signup");
            return;
        }
        if(
            savedUser.email === formData.email && savedUser.password === formData.password
        ){
            setError("");
            localStorage.setItem("isLoggedIn", "true");
            navigate("/products");
        }
        else{
            setError("Invalid email or password");
        }
    }

    return(
        <div>
            <h2 style={{ color: "#00BFFF", margin: "1rem 0" }}>Login</h2>
            <form onSubmit={handleSubmit}>
                <TextInput
                   label="Email"
                   description="Please enter your email"
                   placeholder="eg. racheal@gmail.com"required
                   value={formData.email}
                   onChange={function(event){
                            handleChange(event, "email")}}
                    type = "email"
                    className='mt-2'
                 />
                <PasswordInput
                    label="Password"
                    description="Please enter your password"
                    placeholder="eg. rachel12"required
                    value={formData.password}
                    onChange={function(event){
                        handleChange(event, "password")}}
                    className='mt-2'
                />
                <Button variant ="filled" type="submit" className="mt-5">Login</Button>
            </form>

        </div>

    );
}

export default Login;