import React from 'react'
import { Link } from 'react-router-dom';
import logo from '../images/mini-loop.svg';

export const Header = () => {
  return (
    <header className="App-header">
      <div className='header-nav'>
        <img src={logo} className="App-logo" alt="logo" />
        {/* Navigation */}
        <nav className='nav-bar'>
          <Link to="/login" className='App-link login-link'>Log In</Link>
          <Link to="/signup" className='App-link signup-link'>Sign Up</Link>
        </nav>
      </div>
    </header>
  )
}
