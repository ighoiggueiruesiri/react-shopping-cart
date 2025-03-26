import { createContext, useState, useEffect } from "react";

//create the context
export const ShoppingCartContext = createContext(null);

//create the global state that receives components as children
export default function ShoppingCartProvider({children}){

    //create a variable for loading
    const[loading, setLoading] = useState(true);

    //create a variable for list of products
    const[listOfProducts, setListOfProducts] = useState([]);

    //set variable for product details
    const[productDetails, setProductDetails] = useState(null)

    //set variable for cart item
    const[cartItems, setCartItems] = useState([]);

    const [cartItemsTotal, setCartItemsTotal] = useState(0);

    //function to handle cart addition
    function handleCart(getProductDetails){
        //console.log(getProductDetails);

        //get current cart
        let cpyExistingCartItem = [...cartItems];

        //check that product doesn't exist in cart
        const productId = cpyExistingCartItem.findIndex(cartItems=>cartItems.id === getProductDetails.id);
        //console.log(productId);
        if(productId === -1){
            cpyExistingCartItem.push({
                ...getProductDetails,
                quantity: 1,
                totalPrice: getProductDetails.price
            })

        }else{

            //generate new quantity
            let new_quantity = parseInt(cpyExistingCartItem[productId].quantity, 10) + 1;
            //generate new price
            let new_price = parseFloat(cpyExistingCartItem[productId].totalPrice) + parseFloat(getProductDetails.price);

            //set new quantity and price
            cpyExistingCartItem[productId].quantity = new_quantity;
            cpyExistingCartItem[productId].totalPrice = parseFloat(new_price).toFixed(2);
        }

        if (cpyExistingCartItem.length !== 0){

            let total = 0;
            cpyExistingCartItem.forEach(item => {
                total = parseFloat(total) + parseFloat(item.totalPrice);
            });

            total = parseFloat(total).toFixed(2); 
            setCartItemsTotal(total);
            localStorage.setItem('cartItemsTotal', total);

        }else{
            
            setCartItemsTotal(0);
            localStorage.setItem('cartItemsTotal', 0);
        }

        //set cart
        setCartItems(cpyExistingCartItem);
        localStorage.setItem('cartItems', JSON.stringify(cpyExistingCartItem))
    }

    //handle removal from cart
    function handleCartRemoval(getProductDetails){
        //console.log(getProductDetails);

        //get current cart
        let cpyExistingCartItem = [...cartItems];

        //check that product doesn't exist in cart
        const productId = cpyExistingCartItem.findIndex(cartItems=>cartItems.id === getProductDetails.id);
        //console.log(productId);

        if(productId !== -1){
            
            //generate new quantity
            let new_quantity = parseInt(cpyExistingCartItem[productId].quantity, 10) - 1;
            //generate new price
            let new_price = parseFloat(cpyExistingCartItem[productId].totalPrice) - parseFloat(getProductDetails.price);

            //check that the reduction has reached 0
            if(new_quantity === 0){

                //delete item from array
                cpyExistingCartItem.splice(productId, 1);

            }else{

                //set new quantity and price
                cpyExistingCartItem[productId].quantity = new_quantity;
                cpyExistingCartItem[productId].totalPrice = parseFloat(new_price).toFixed(2);

            }

        }

        if (cpyExistingCartItem.length !== 0){
            let total = 0;
            cpyExistingCartItem.forEach(item => {
                total = parseFloat(total) + parseFloat(item.totalPrice);
            });

            total = parseFloat(total).toFixed(2);
            setCartItemsTotal(total);
            localStorage.setItem('cartItemsTotal', total);

        }else{

            setCartItemsTotal(0);
            localStorage.setItem('cartItemsTotal', 0);
        }

        //set cart
        setCartItems(cpyExistingCartItem);
        localStorage.setItem('cartItems', JSON.stringify(cpyExistingCartItem))
    }

    //function to fetch list of product
    async function fetchListOfProducts(){
        try{
            const apiResponse = await fetch('https://dummyjson.com/products', {method: 'GET'});
            const result = await apiResponse.json();
            setListOfProducts(result.products);
            setLoading(false);
        }catch(e){
            console.log(e);
        }
    }

    async function test(){
        try{
            const apiResponse = await fetch('https://api.feedbagagrihub.com/api/users/register/');
            const result = await apiResponse.json();
            console.log(result);
        }catch(e){
            console.log(e);
        }
    }

    useEffect(() => {
        //calling of the function to list product
        fetchListOfProducts();

        test();

        //check for cart items if they exists
        setCartItems(JSON.parse(localStorage.getItem('cartItems')) || []);
        setCartItemsTotal(localStorage.getItem('cartItemsTotal') || 0);

    }, []);
    
    return <ShoppingCartContext.Provider value={{listOfProducts, 
                                                loading, 
                                                setLoading, 
                                                productDetails, 
                                                handleCart,
                                                handleCartRemoval,
                                                cartItems,
                                                cartItemsTotal,
                                                setProductDetails}}>
                {children}
            </ShoppingCartContext.Provider>
}