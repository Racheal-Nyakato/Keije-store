import { useNavigate } from "react-router-dom";
import Products from "./Products";
import { Button } from '@mantine/core';
import "./Home.css"

function Home (){
    const navigate = useNavigate();
    return(
            <div className="home-container" >
            <h1>Keije's....your one-stop shop!! </h1>
            <p></p>
            <p className="subp"> Find the perfect appliance for your home today!</p>
      <Button variant="filled" color="#1B3C53" size="xl" radius="md" onClick={() => navigate("/login")}>Shop Now</Button>;
    </div>
    );
}

export default Home;