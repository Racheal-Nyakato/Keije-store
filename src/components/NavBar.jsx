import {Link,useNavigate} from 'react-router-dom'
import "./NavBar.css"

function NavBar(){
    const navigate = useNavigate();
    const isLoggedIn = localStorage.getItem("loggedIn") === "true";

     const handleLogout = () => {
    //Remove login status when user logs out
    localStorage.removeItem("loggedIn");
    navigate("/login");
  };


    return(
      <header className="navbar">
      <h1>Keije's Store</h1>
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/login">Login</Link>
        <Link to="/signup">SignUp</Link>
        <span onClick={() => navigate(isLoggedIn ? "/products" : "/login")}>
          Products
        </span>
        {/* Only show logout when logged in */}
        {isLoggedIn && (
            <button 
              onClick={handleLogout} 
              style={{ background: "none", border: "none", color: "blue", cursor: "pointer" }}
            >
              Logout
            </button>
        )}
        </div>
        </header>
    );

}

export default NavBar;