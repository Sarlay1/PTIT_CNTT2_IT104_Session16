import React, { Component } from 'react'

export default class ClickCounter extends Component {
  state = {
    count: 0
  };
  handleClick = () => {
    this.setState({ count: this.state.count + 1 });
  };

  render() {
    return (
     <div style={{ textAlign: 'center', marginTop: '40px' }}>
        <h2>Số lần nhấn: {this.state.count}</h2>
        <button onClick={this.handleClick}>Click me</button>
      </div>

    )
  }
}
