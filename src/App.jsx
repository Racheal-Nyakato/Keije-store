import NavBar from "./components/NavBar.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import SignUp from "./pages/SignUp.jsx";
import Login from "./pages/Login.jsx";
import Products from "./pages/Products.jsx"
import productsData from "./ProductsData";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./index.css"

function App() {
return(
  <BrowserRouter>
  <div className="app-wrap">
  <NavBar/>
  <div className="content-wrap">
    <Routes>
      <Route path = '/' element ={<Home/>}/>
      <Route path = '/login' element ={<Login/>}/>
      <Route path = '/signup' element ={<SignUp/>}/>
      <Route path = '/products' element ={<Products products={productsData}/>}/>
    </Routes>
    </div>
    <Footer/>
    </div>
    </BrowserRouter>
);
}

export default App
