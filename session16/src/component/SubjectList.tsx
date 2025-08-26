import React, { Component } from 'react'

export default class SubjectList extends Component {
  render() {
    const subjects = ['Toán', 'Văn', 'Anh', 'Tin học', 'Hóa', 'Vật lý'];
    return (
      <div>
        <h2 style={{ textAlign: 'center' }}>Subject List</h2>
        <ul style={{ listStyleType: 'none', padding: 0 }}>
          {subjects.map((subject, index) => (
            <li
          key={index}
          style={{
            backgroundColor: '#4fc3f7',
            color: 'white',
            padding: '10px',
            margin: '5px 0',
            borderRadius: '5px',
            textAlign: 'center',
            fontWeight: 'bold',
          }}
        >
          {subject}
        </li>

          ))}
        </ul>
      </div>
    )

  }

}
