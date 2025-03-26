import { useContext } from "react";
import { ShoppingCartContext } from "../../context";
import Container from "react-bootstrap/esm/Container";
import Badge from 'react-bootstrap/Badge';
import ListGroup from 'react-bootstrap/ListGroup';
import Alert from 'react-bootstrap/Alert';
import Button from 'react-bootstrap/Button';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col'; 
import { useNavigate } from "react-router-dom";

export default function ProductCart(){

    const{cartItems, handleCart, handleCartRemoval, cartItemsTotal} = useContext(ShoppingCartContext);
    
    //create navigate variable
    const navigate = useNavigate();

    //function to navigate to details page with id
    function navigateToProductList(){
        navigate(`/shop/product_list/`);
    }

    return(
        <>
            <Container className="mt-5">
                <h1>Order Summary</h1>
                {
                    Array.isArray(cartItems) && cartItems.length !== 0 ?

                        cartItems.map((item, index) => {
                            
                            return(
                            <ListGroup as="ol" key={index} >
                                <ListGroup.Item
                                    as="li"
                                    className="d-flex justify-content-between align-items-start"
                                >
                                    <div className="ms-2 me-auto">
                                        <div className="fw-bold">Item: {item.title}</div>
                                        Price: ${item.totalPrice}
                                    </div>
                                    <Badge bg="primary" pill>
                                        Qty: {item.quantity}
                                    </Badge>  
                                </ListGroup.Item>
                                
                                <Alert variant="secondary">
                                <Row>
                                    <Col className="col-8 col-md-9">
                                        <Button variant="success m-1" onClick={()=>handleCart(item)}>+</Button>
                                        <Button variant="danger m-1" onClick={()=>handleCartRemoval(item)}>-</Button>
                                    </Col>
                                    <Col className="col-4 col-md-3">
                                        <Button variant="danger m-1" onClick={()=>handleCartRemoval(item)}>Remove</Button>
                                    </Col>
                                </Row>
                                </Alert>
                            </ListGroup>
                            )
                        })

                    :
                        <Alert variant="danger">
                            <Alert.Heading>Empty cart</Alert.Heading>
                            <p>
                                Please add items to shoping cart
                            </p>
                        </Alert>

                }

                <Alert variant="secondary mt-2">
                    <Alert.Heading>Total Price of Items</Alert.Heading>
                    {cartItemsTotal}
                    <hr />
                    <div className="d-flex justify-content-end">
                    <Button variant="warning m-1">Checkout</Button>
                    <Button variant="danger m-1" onClick={()=>navigateToProductList()} >Shop</Button>
                    </div>
                </Alert>
            </Container>
        </>
    )
}