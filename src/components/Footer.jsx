import "./Footer.css"

function Footer(){
    return(
        <footer style={{ padding: "10px", background: "#4A9782", marginTop: "20px", textAlign: "center",
        color: "black",
        fontSize: "14px",}}>
            <p>&copy;{new Date().getFullYear()} Keije's Store. All rights reserved.</p>
        </footer>
    );

}

export default Footer;