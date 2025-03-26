import React, { Component } from 'react';
import Container from 'react-bootstrap/esm/Container';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import react from '../assets/react.svg';

class ErrorBoundary extends Component {

    constructor(props) {
        super(props);
        this.state = { hasError: false };
    }

    static getDerivedStateFromError(error) {
        // Update state to indicate that an error has been caught
        return { hasError: true };
    }

    componentDidCatch(error, info) {
        // Log the error to an error reporting service
        console.error("Error caught by error boundary:", error, info);
    }

    render() {
        if (this.state.hasError) {
        // You can render any custom fallback UI
        return(
            <Container className="text-center mt-5">
                    <Card>
                        <Card.Img variant="top" src={react} width={200} height={200} className='mt-4'/>
                        <Card.Body>
                            <Card.Title>Something went wrong</Card.Title>
                            <Card.Text>Reload Page</Card.Text>
                        </Card.Body>
                        <Card.Footer>
                            <small className="text-muted">Last updated 3 mins ago</small>
                        </Card.Footer>
                    </Card>
            </Container>
        )
        
        }

        return this.props.children; 
    }
}

export default ErrorBoundary;