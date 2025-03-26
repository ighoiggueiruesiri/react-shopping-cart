import Container from "react-bootstrap/esm/Container";
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Spinner from 'react-bootstrap/Spinner';
import { useContext } from "react";
import { ShoppingCartContext } from "../../context";
import { useNavigate } from "react-router-dom";

export default function ProductList(){

    //get the needed variables from global context
    const {listOfProducts, setLoading, loading} = useContext(ShoppingCartContext);

    //create navigate variable
    const navigate = useNavigate();

    //function to navigate to details page with id
    function handleNavigateToProductDetails(productId){
        //reset the loading state as its necessary for the next page
        setLoading(true)
        navigate(`/shop/product_details/${productId}`);
    }
    
    //set loading while product list is loading
    if(loading) return <Spinner animation="grow" variant="primary"/>
    
    return(
        <>
            <Container className="mt-5">
                <h2 className='text-center mb-4'>Welcome To Our Exclusive Shop</h2>
                <Row>
                    {
                        listOfProducts.map((item, index) => (
                        <Col key={index} xs={12} sm={6} md={4} lg={3} className="mb-4">
                            <Card>
                                <Card.Img variant="top" src={item.images} />
                                <Card.Body>
                                    <Card.Title>{item.title}</Card.Title>
                                    <Card.Text>${item.price}</Card.Text>
                                    <Button onClick={()=>handleNavigateToProductDetails(item.id)} variant="primary">View Details</Button>
                                </Card.Body>
                            </Card>
                        </Col>
                        ))
                    }
                </Row>
            </Container>
        </>
    )
}