
import {useState} from 'react';
import { useNavigate } from 'react-router-dom';
import { TextInput, Button, PasswordInput, NumberInput} from '@mantine/core';


function SignUp(){
    const [formData, setformData] = useState(
        {
            firstname: "",
            lastname: "",
            phoneNumber: "",
            email: "",
            password: "",
            confirmPassword:""
        }
    );

    const [error, setError] = useState("");
    const navigate = useNavigate();
//onchange - a property you put on an element to say when this changes, do something.
//handlechange - function which says what exactly to do when it changes
    function handleChange(eventOrValue, field){
        let currentValue = eventOrValue && eventOrValue.target? eventOrValue.target.value: eventOrValue;
        setformData((prev)=>({
            ...prev,
            [field]:currentValue
        }));
    }
    
    function handleSubmit(event){
        event.preventDefault();
        console.log ("Form submitted", formData)
        //validation checks
        if(formData.password !== formData.confirmPassword){
           setError("Passwords do not match");
           return;
        }
        setError(""); //clears error before saving
        //saving user details after validation passes
        //localStorage is a browser storage where you can save data that stays even if you close or reload the page.
        //stringify converts object- the form into a string so it can be saved
        localStorage.setItem("user", JSON.stringify(formData));
        //redirect to login page
        navigate("/products");
    };

    

    return(
        <div style={{
      backgroundColor: "#0D1B2A",
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      color: "#FFFFFF",
      flexDirection: "column",
      padding: "1rem"
    }}>
        <h2 style={{ color: "#00BFFF", margin: "1rem 0", fontSize: "20px" }} >Signup</h2>
       <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", width: "500px", gap:"20px"}}>
         <TextInput
            label="First Name"
            description="Please enter your first name"
            placeholder="eg. Racheal"required
            value={formData.firstname}
            onChange={function(event){
                handleChange(event, "firstname")}}
            className='mt-2'
        />
         <TextInput
            label="Last Name"
            description="Please enter your last name"
            placeholder="eg. Racheal"required
            value={formData.lastname}
            onChange={function(event){
                handleChange(event, "lastname")}}
            className='mt-2'
        />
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
         <NumberInput
            label="Phone Number"
            description="Please enter your phone number"
            placeholder="eg. 12346"required
            value={formData.phoneNumber}
            onChange={function(value){
                handleChange(value, "phoneNumber")}}
            type = "number"
            className='mt-2'
        />
        
        <PasswordInput
            label="Create Password"
            description="Please enter your password"
            placeholder="eg. rachel12"required
            value={formData.password}
            onChange={function(event){
                handleChange(event, "password")}}
            className='mt-2'
        />
        <PasswordInput
            label="Confirm Password"
            description="Re-enter your password"
            placeholder="eg. rachel12"required
            value={formData.confirmPassword}
            onChange={function(event){
                handleChange(event, "confirmPassword")}}
            className='mt-2'
        />
        <Button variant="filled" type="submit" className='mt-5'>Create Account</Button>
       </form>
       </div>
    )
}

export default SignUp;