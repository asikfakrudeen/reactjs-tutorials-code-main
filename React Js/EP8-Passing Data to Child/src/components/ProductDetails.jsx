import PropTypes from 'prop-types'

const ProductDetails = (props) => {

  // Destructuring //
  let { deepName = "SAMSUNG", deepPrice = 2000, deepDescription = "12GB RAM with 240GB" } = props;
    
  return (
    <section>
        <h3> {deepName} </h3>
        <h6> {deepPrice} </h6>
        <p> {deepDescription} </p>
    </section>
  )
}

export default ProductDetails

// Validating props through PropTypes //
ProductDetails.propTypes = {
    deepName : PropTypes.string.isRequired,
    deepPrice : PropTypes.number.isRequired,
    deepDescription : PropTypes.string.isRequired

// ProductDetails.defaultProps = {
//     deepName : "SAMSUNG",
//     deepPrice : 2000,
//     deepDescription : "12GB RAM with 240GB"
// }
}