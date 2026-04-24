import React from 'react'

function UserCard(props) {
  return (
    <div style={{ border: "1px solid black", padding: "10px", margin: "10px", width: "200px" }}>
      <h3>User Card</h3>
      <p>Name: {props.name}</p>
      <p>Age: {props.age}</p>
      <p>Email: {props.email}</p>
    </div>
  )
}

function App() {
  return (
    <div>
      <h2>User Cards</h2>
      <UserCard name="Rahul Sharma" age={21} email="rahul@gmail.com" />
      <UserCard name="Priya Singh" age={23} email="priya@gmail.com" />
      <UserCard name="Amit Kumar" age={25} email="amit@gmail.com" />
    </div>
  )
}

export default App