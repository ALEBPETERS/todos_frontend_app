import React from 'react'

function Footer() {
  return (
    <footer className="bg-black text-900 text-center lg:text-left p-12">
      <div className="container mx-auto p-4 border-t border-b border-gray-500 lg:flex lg:items-center">
        <div className="mt-12 lg:mt-0">
          <p className="text-sm text-gray-600 text-center">
            Copyright{new Date().getFullYear()} todoApp. All rights reserved, design by peters world inc.
          </p>
        </div>
        <div className="mt-6 lg:mt-0">
          <a href="#" className="text-gray-600 hover:text-gray-400">
            Contact us
          </a>
        </div>
      </div>
    </footer>
    
  )
} 

export default Footer



