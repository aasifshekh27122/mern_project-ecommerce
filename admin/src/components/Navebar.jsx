import React from 'react'
import {assets} from '../assets/assets'

const Navebar = ({setToken}) => {
  return (
    <div className="flex items-center justify-between py-2 px-[4%] flex-nowrap">
  <img className="w-[80px] sm:w-[100px]" src={assets.logo} alt="logo" />
  <button onClick={()=>setToken('')} className="bg-gray-600 text-white px-5 py-2 sm:px-7 sm:py-2 rounded-full">
    Logout
  </button>
</div>

  )
}

export default Navebar
