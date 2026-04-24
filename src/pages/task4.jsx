import React from 'react'

const itemsList = [
  { title: "React is Amazing", url: "https://reactjs.org", author: "Rahul", num_comments: 5, points: 120, objectID: 1 },
  { title: "JavaScript Basics", url: "https://javascript.info", author: "Priya", num_comments: 10, points: 85, objectID: 2 },
  { title: "CSS Tips and Tricks", url: "https://css-tricks.com", author: "Amit", num_comments: 3, points: 60, objectID: 3 },
  { title: "Learn Node.js", url: "https://nodejs.org", author: "Sneha", num_comments: 7, points: 95, objectID: 4 }
]

function App() {
  return (
    <div>
      <h2>Article List</h2>
      <table border="1">
        <thead>
          <tr>
            <th>Title</th>
            <th>URL</th>
            <th>Author</th>
            <th>Comments</th>
            <th>Points</th>
          </tr>
        </thead>
        <tbody>
          {itemsList.map(function(item) {
            return (
              <tr key={item.objectID}>
                <td>{item.title}</td>
                <td><a href={item.url}>{item.url}</a></td>
                <td>{item.author}</td>
                <td>{item.num_comments}</td>
                <td>{item.points}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

export default App