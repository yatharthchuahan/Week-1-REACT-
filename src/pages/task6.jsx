import React from 'react'

function ProductItem(props) {
  return (
    <div style={{ border: "1px solid gray", padding: "8px", margin: "5px" }}>
      <p>Product: {props.name}</p>
      <p>Price: Rs.{props.price}</p>
    </div>
  )
}

function ProductList() {
  const products = [
    { name: "Laptop", price: 55000 },
    { name: "Mouse", price: 800 },
    { name: "Keyboard", price: 1200 },
    { name: "Monitor", price: 12000 },
    { name: "Headphones", price: 2500 }
  ]

  return (
    <div>
      <h2>Product List</h2>
      {products.map(function(product, index) {
        return (
          <ProductItem
            key={index}
            name={product.name}
            price={product.price}
          />
        )
      })}
    </div>
  )
}

function App() {
  return (
    <div>
      <ProductList />
    </div>
  )
}

export default App