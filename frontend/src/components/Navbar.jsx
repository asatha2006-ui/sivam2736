import react from 'react'
import {link} from "react-router-dom"

const Navbar = () => {
  return (
    <nav className='bg-gray-800 text-white p-4'>
      <div>
        <link to="/" className="text-white mr-4">Home</link>
      </div>
    </nav>
    
  );
};
export default Navbar;
