import React from 'react'
import { IoSearchSharp } from "react-icons/io5";
import { RiMenu3Line } from "react-icons/ri";



function Nav() {





  function menubar() {
    let menuList = document.getElementById("menuList")
    menuList.style.maxHeight = "300px"

    if (menuList.style.maxHeight === "300px") {
      menuList.style.maxHeight = "0px"
    } else {
      menuList.style.maxHeight = "300px"
    }
  }




  return (

    <nav className='border fixed -mt-[70px] w-full bg-slate-100 h-[70px] flex justify-between items-center px-5'>

      {/* logo name */}

      <div className='text-2xl font-bold italic'>Mahi</div>

      {/* searchbar */}


      <div className='sm:flex items-center hidden gap-2'>
        <input type="text" className='rounded-[5px] md:w-[300px] w-[200px] pl-3 pr-3 py-1 border-[1px] border-black outline-none' placeholder='Search any product...' />
        <button className='border border-blue-600 px-2 py-2 rounded-[5px]'><IoSearchSharp className='text-blue-600' /></button>
      </div>

      <ul className='gap-3 sm:flex hidden ' id='menuList'>
        <li>Home</li>
        <li>About Us</li>
        <li>Contact Us</li>
      </ul>



      {/* menubar-icone */}

      <div className='flex sm:hidden text-2xl' onClick={menubar}><RiMenu3Line /></div>

    </nav>

  )
}

export default Nav
