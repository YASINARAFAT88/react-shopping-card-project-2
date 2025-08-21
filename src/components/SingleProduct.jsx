import React from 'react';

const SingleProduct = ({pd, handleCart}) => {
    const { price, description, image} = pd
    return (
        <div>
            <div className="card">
            <img className='card-img' src={image} alt="" />
            <h3>{pd.title.slice(0,10)}</h3>
            <p>{description}</p>
            <div className="card-footer">
              <h3>{price}$</h3>
              <button onClick={()=> handleCart(pd)} className='add-btn'>Add To Cart</button>
            </div>
          </div>
        </div>
    );
};

export default SingleProduct;