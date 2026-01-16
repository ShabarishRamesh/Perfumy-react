//Creating React components for ProductSection
function ProductSection(){
  return(
    <div className='ProductSection'>
      <h2>Product Section</h2>
      <div className='ProductCards'>
        <div className='ProductCard'>
          <img src="/images/one.jpg" alt="Designs Club"/>
          <p>Designer Club-Be Spoke by Perfume Lounge Men's Perfume | Premium Long Lasting Perfume</p>
        </div>
        <div className='ProductCard'>
          <img src="./images/three.jpg" alt="villain"/>
          <p>Fogg Wood Extreme, Eau De Parfum, Long-lasting Perfume, 100ml</p> 
        </div>
        <div class="ProductCard">
                <img src="./images/two.jpg" alt="Designs Club"/>
                <p>Designer Club-Be Spoke by Perfume Lounge Men's Perfume | Premium Long Lasting Perfume</p>
            </div>
      </div>
    </div>
  )
}

export default ProductSection;