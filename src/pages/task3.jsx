import React from 'react'

function App() {
  let userName = "Yatharth"
  let greeting = `Hello, ${userName}!`

  return (
    <div>
      <h1>{greeting}</h1>
      <p>Welcome to my React app</p>
    </div>
  )
}

export default App