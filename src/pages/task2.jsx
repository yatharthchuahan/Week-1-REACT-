import React from 'react'

function App() {
  let currentDate = new Date()
  let dateString = currentDate.toLocaleString()

  return (
    <div>
      <h2>Current Date and Time</h2>
      <p>{dateString}</p>
    </div>
  )
}

export default App