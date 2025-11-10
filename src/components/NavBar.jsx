import React from 'react'
import {Link} from 'react-router-dom'
import '../style/NavBar.css';
export default function NavBar() {
  return (
    <nav>
      <ul>
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/Weather">Weather</Link>
        </li>
        <li>
            <Link to="/About">About</Link>  
          </li>
          <li>
            <Link to="/login">S'authentifier</Link>
          </li>

      </ul>
    </nav>
  )
}
