import { useEffect, useState } from 'react'
import './App.css'
import SingleProduct from './components/SingleProduct'

function App() {
  const [products, setProducts] = useState([])
  const [cart, setCart] = useState([])
  useEffect(()=>{
    fetch('../public/fakeData.json')
    .then(res => res.json())
    .then(data => setProducts(data))
  },[])


  // add new cart from cards
  const handleCart = p =>{
    const isExist = cart.find(pd => pd.id == p.id);
    if(!isExist){
      setCart([...cart, p])
    }else{
      alert('cart Already Exist ')
    }
    console.log(p)
  }

  // Remove Item from Cart

  const handleRemove = id =>{
    const newCart = cart.filter(item => item.id !== id)
    setCart(newCart)
    console.log(newCart)
  }

  return (
    <>
      <div className="main-container">
        <div className="cards-container">
          {
            products.map(pd=> <SingleProduct
            handleCart={handleCart}
            pd={pd}
            ></SingleProduct>)
          }
          
        </div>
        <div className="cart-container">
          <h2>This is Cart</h2>
          <div className="cart-title">
            <h5>Name: </h5>
            <h5>Price: </h5>
          </div>
          <div>
            {
              cart.map((item, index) => <div className='cart-info'>
                <h3>{index+1}</h3>
                <h3>{item.title.slice(0,10)}</h3>
                <h3>{item.price}</h3>
                <button onClick={()=>handleRemove(item.id)}>Remove</button>
              </div>)
            }
          </div>
        </div>
      </div>
    </>
  )
}

export default App
