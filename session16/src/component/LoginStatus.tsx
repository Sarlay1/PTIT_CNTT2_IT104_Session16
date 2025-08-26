import React, { Component } from 'react'

interface LoginStatusState {
  isLoggedIn: boolean;
}

export default class LoginStatus extends Component<{}, LoginStatusState> {
    state: LoginStatusState = {
      isLoggedIn: false
    };

    toggleLogin = () => {
      this.setState(prevState => ({
        isLoggedIn: !prevState.isLoggedIn
      }));
    };

  render() {
    return (
      <>
        <h2>Login Status</h2>
        <p>{this.state.isLoggedIn ? 'Logged In' : 'Logged Out'}</p>
        <button onClick={this.toggleLogin}>
          {this.state.isLoggedIn ? 'Logout' : 'Login'}
        </button>
      </>
    )
  }
}
