import React, { useState } from 'react';

const ProductForm = ({handelProducts}) => {
    const [error, setError] = useState('');
    const handelProduct = e =>{
        e.preventDefault();
        const name = e.target.name.value;
        const price = e.target.price.value;
        const quantity = e.target.quantity.value;
        // console.log(name, price, quantity);
        const newProduct = {
            name,
            price,
            quantity
        }
        if(name.length === 0){
            setError('Please provide a product name')
            return;  
        }
        else if(price <= 0){
            setError('Please add price')
            return;  
        }
        else if(price === 0){
            setError('Add valid price')
            return;  
        }
        else if(quantity <= 0){
            setError('Please add quantity')
            return;  
        }
        else{
            setError('')
        }
        handelProducts(newProduct)
    }
    return (
        <div> <h2>Add A New Product</h2>
            <form onSubmit={handelProduct}>
                <input type="text" name='name' placeholder='Product Name'/>
                <br />
                <input type="text" name='price' placeholder='Product Price'/>
                <br />
                <input type="text" name='quantity' placeholder='Product Quantity'/>
                <br />
                <input type="submit" value="Submit" />
            </form>
            <p style={{color: 'red'}}><small>{error}</small></p>
        </div>
    );
};

export default ProductForm;