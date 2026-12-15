import axios from "axios";
import EditProductForm from "../components/EditProductForm";
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

function EditProductPage() {
  const { productId } = useParams();
  const navigate = useNavigate();
  const [editProduct, setEditProduct] = useState(null);

  const getEditProductById = async () => {
    try {
      const result = await axios(`http://localhost:4001/products/${productId}`);
      setEditProduct(result.data.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getEditProductById();
  }, [productId]);

  return (
    <div>
      <h1>Edit Product Page</h1>
      <EditProductForm product={editProduct} productId={productId} />
      <button onClick={() => navigate("/")}>Back to Home</button>
    </div>
  );
}

export default EditProductPage;
