import React from 'react'


function App() {
  let myName = "Yatharth Chauhan"
  let myProfession = "Web Developer"
  let myHobby = "Playing cricket"

  return (
    <div>
      <h1>My Personal Info</h1>
      <p>Name: {myName}</p>
      <p>Profession: {myProfession}</p>
      <p>Hobby: {myHobby}</p>
    </div>
  )
}

export default App