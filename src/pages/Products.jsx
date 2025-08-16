
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import productsData from "../ProductsData";


function Products({products}){

    const navigate = useNavigate();

    //user(guests) redirection to login
    useEffect(()=>{
        if(localStorage.getItem("isLoggedIn")!== "true"){
            navigate("/login")
        };
    }, 
    [navigate]);

    const [categoryFilter, setCategoryFilter] = useState("All");
    const [filteredProducts, setFilteredProducts] = useState(products);
     //  Generate unique category list dynamically
    const categories = ["All", ...new Set(productsData.map(p => p.category))];

    //filter products when category changes or productt prop changes
    useEffect(()=>{
        if(categoryFilter === "All"){ //ifall, then filteredproducts shd be full product list
            setFilteredProducts(products);
        }else{//if specific category chosen, filter to show products in that acategory
            setFilteredProducts(products.filter(p =>p.category === categoryFilter)
        );
        }
    }, [categoryFilter]);

    return(
        <div style={{ padding: "20px", backgroundColor: "#034C53", color: "#fff", minHeight: "100vh" }}>
            <h1 style={{ textAlign: "center", color: "#ffcc00", fontSize:"20px" }}>Our Products</h1>
            <div >
            <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            style={{
            padding: "10px",
            backgroundColor: "white",
            color: "black",
            border: "1px solid #00ffcc",
            borderRadius: "5px",
          }}
            >
            {categories.map((category, idx) => (
            <option key={idx} value={category}>
            {category}
            </option>
            ))}
            </select>
            </div>
            <div style={{ display: "flex", gap: 30, marginTop: 20, flexWrap: "wrap" }}>
                {filteredProducts.length === 0?(
                    <p>No products found.</p>
                ):(
                    filteredProducts.map((product, index)=>{
                        return(
                        <div key={index} style={{padding: 10, width: 200, textAlign: "center"}} >
                            <img src={product.image} alt={product.name} />
                            <h3>{product.name}</h3>
                            <p>{product.description}</p>
                            <p><strong>UGX{product.price}</strong></p>
                            <p>{product.category}</p>
                        </div>)
                    }))
                }
            </div>
        </div>
    );

}

export default Products;