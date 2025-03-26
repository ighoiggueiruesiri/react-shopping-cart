import Image from 'react-bootstrap/Image';
import shop from '../../assets/shop.jpg';
import open from '../../assets/open.jpg';
import Container from 'react-bootstrap/esm/Container';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Spinner from 'react-bootstrap/Spinner';
import Nav from 'react-bootstrap/Nav';
import { useContext } from "react";
import { ShoppingCartContext } from "../../context";
import { useNavigate } from "react-router-dom";
import Header from "../../header";

export default function Home(){

    //get the needed variables from global context
    const {listOfProducts, setLoading, loading} = useContext(ShoppingCartContext);

    //create navigate variable
    const navigate = useNavigate();

    //function to navigate to details page with id
    function handleNavigateToProductList(){
        navigate(`/shop/product_list`);
    }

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
            <Header/>
            <Image src={shop} fluid />
            <Container className="mt-5">
                <h2 className='text-center mb-4'>Welcome to Exclusive Shopping Feast</h2>
                <Row>
                    {
                        listOfProducts.slice(0,4).map((item, index) => (
                        <Col key={index} xs={12} sm={6} md={4} lg={3} className="mb-4">
                            <Card>
                                <Card.Img variant="top" src={item.images} />
                                <Card.Body>
                                    <Card.Title>{item.title}</Card.Title>
                                    <Card.Text>${item.price}</Card.Text>
                                    <Button onClick={()=>handleNavigateToProductDetails(item.id)} variant="secondary">View Details</Button>
                                </Card.Body>
                            </Card>
                        </Col>
                        ))
                    }
                </Row>
                <center className='mb-5'>
                    <Button onClick={()=>handleNavigateToProductList()} variant="danger" size="lg">Visit Shop</Button>
                </center>
            </Container>
            <Image src={open} fluid />
            <Nav className="justify-content-center mt-5 mb-4" activeKey="/home">
                <Nav.Item>
                    <Nav.Link href="/home">Twitter</Nav.Link>
                </Nav.Item>
                <Nav.Item>
                    <Nav.Link eventKey="link-1">Instagram</Nav.Link>
                </Nav.Item>
                <Nav.Item>
                    <Nav.Link eventKey="link-2">Facebook</Nav.Link>
                </Nav.Item>
            </Nav>
        </>
    )
}