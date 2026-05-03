import React from 'react'

const Navbar = () => {
  return (
    <nav>
      <ul style={{ display: "flex", gap: "20px", listStyle: "none" }}>
        <li>Home</li>
        <li>Mobiles</li>
        <li>Clothing</li>
      </ul>
    </nav>
  )
}

export default Navbar