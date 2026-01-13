import { useState } from "react";

const ProductCard = ({ product }) => {
  const [showDetails, SetShowDetails] = useState(false);

  function toggleDetails(){
    SetShowDetails(!showDetails)
  }
  return (
    <div
      style={{
        border: "1px solid #ccc",
        borderRadius: "8px",
        padding: "16px",
        textAlign: "center",
        maxWidth: "300px",
        margin: "10px auto",
      }}
    >
       <h2>Product:{product.name} </h2>
      <p>Price: {product.price}</p>

      
     <button onClick={toggleDetails}>
        {showDetails?"Hide":"Show"} Details
      </button>
      {showDetails && <p>{product.description}</p>}
    </div>
  );
};

export default ProductCard;
