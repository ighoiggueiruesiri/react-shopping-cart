import { useContext, useEffect } from "react";
import { useParams } from "react-router-dom";
import { ShoppingCartContext } from "../../context";
import Spinner from 'react-bootstrap/Spinner';
import Container from "react-bootstrap/esm/Container";
import ListGroup from 'react-bootstrap/ListGroup';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import { useNavigate } from "react-router-dom";
import ButtonGroup from 'react-bootstrap/ButtonGroup';

export default function ProductDetails(){

    //get parameter from the url
    const {id} = useParams();
    const{productDetails, 
         setProductDetails, 
         setLoading, 
         loading, 
         cartItems,
         handleCart,
         handleCartRemoval} = useContext(ShoppingCartContext)

    //create navigate variable
    const navigate = useNavigate();

    //function to navigate to details page with id
    function navigateToProductList(){
        navigate(`/shop/product_list/`);
    }

    //function to navigate to details page with id
    function navigateToCart(){
        navigate(`/shop/product_cart/`);
    }

    //function to fetch list of product
    async function fetchDetailsOfProducts(pid){
        try{
            const apiResponse = await fetch(`https://dummyjson.com/products/${pid}`, {method: 'GET'});
            const result = await apiResponse.json();
            if(result){
                setProductDetails(result);
                setLoading(false);
            }

        }catch(e){
            console.log(e);
        }
    }

    useEffect(() => {
        //calling of the function
        fetchDetailsOfProducts(id);
    }, [id]);

    console.log("this is", cartItems);

    return(
        <>
            <Container className="text-center mt-5 mb-5">
                <h1>This is the details of Products</h1>
                {
                    loading?<Spinner animation="grow" variant="primary"/>:
                    <Card>
                        <Card.Img variant="top" src={productDetails.thumbnail} />
                        <Card.Body>
                            <Card.Title>{productDetails.title}</Card.Title>
                            <Card.Text>
                                {productDetails.description}
                            </Card.Text>
                        </Card.Body>
                        <ListGroup className="list-group-flush">
                            <ListGroup.Item>Category: {productDetails.category}</ListGroup.Item>
                            <ListGroup.Item>Price: ${productDetails.price}</ListGroup.Item>
                            <ListGroup.Item>Brand: {productDetails.brand}</ListGroup.Item>
                        </ListGroup>
                        <Card.Body>
                            <ButtonGroup aria-label="Basic example">
                                <Button onClick={()=>handleCart(productDetails)} variant="secondary">+</Button>
                                <Button onClick={()=>navigateToCart()} variant="primary">Checkout</Button>
                                <Button onClick={()=>navigateToProductList()} variant="danger">Shop</Button>
                                <Button onClick={()=>handleCartRemoval(productDetails)} variant="secondary">-</Button>
                            </ButtonGroup>
                        </Card.Body>
                    </Card>
                }
            </Container>
        </>
    )
}