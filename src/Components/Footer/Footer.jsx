import React from 'react';
import ReactDOM from 'react-dom/client';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
   <>
    <footer className="p-4 bg-blue-950 md:p-8 lg:p-10">
  <div className="mx-auto max-w-screen-xl text-center">
    <a
      href="#"
      className="flex justify-center items-center text-2xl font-semibold text-gray-900 dark:text-white"
    >
    Welcome to Fashion Byte
    </a>
    <p className="my-6 text-gray-500 dark:text-gray-400">
      Better place to buy good products and we are trusted by many customers
    </p>
    <ul className="flex flex-wrap justify-center items-center mb-6 text-gray-900 dark:text-white">
      <li>
        <Link to="/" className="mr-4 hover:underline md:mr-6 ">
          Home
        </Link>
      </li>
      <li>
        <Link to="" className="mr-4 hover:underline md:mr-6">
          Help
        </Link>
      </li>
      <li>
        <Link to="" className="mr-4 hover:underline md:mr-6 ">
          Offer
        </Link>
      </li>
    </ul>
    <span className="text-sm text-gray-500 sm:text-center dark:text-gray-400">
      © 2025{" "}
      <a href="#" className="hover:underline">
        Fashion Byte  
      </a>
      . All Rights Reserved.
    </span>
  </div>
</footer>

   </>
  )
}

export default Footer;
