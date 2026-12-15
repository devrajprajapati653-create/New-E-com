import {} from 'react'
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube} from "react-icons/fa";

const Footer = () => {
  return (
    <div className="header w-full text-white bg-gray-500 flex justify-between items-center p-2 px-5">
          <div className="flex items-center gap-3 ">
            <h3>Powered by @CodeYogi</h3>
          </div>
          <div className='flex gap-2 p-1 text-black'>
            <FaFacebook size={25} className="bg-white p-1 rounded-full"/>
            <FaInstagram size={25} className="bg-white p-1 rounded-full"/>
            <FaTwitter size={25} className="bg-white p-1 rounded-full"/>
            <FaYoutube size={25} className="bg-white p-1 rounded-full"/>
          </div>
          <div>
            <h3>Copyright ©2026</h3>
          </div>
          
        </div>
  )
}

export default Footer
