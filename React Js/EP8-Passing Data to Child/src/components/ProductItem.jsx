import ProductDetails from './ProductDetails';

const ProductItem = (props) => {

    // Destructuring //
    let {product} = props
    
  return (
    <div>
        <h1> Displaying Product Items </h1>
        <ProductDetails
            deepName = {product.name} 
            deepPrice = {product.price}
            deepDescription = { product.description }
         />
    </div>
  )
}

export default ProductItem