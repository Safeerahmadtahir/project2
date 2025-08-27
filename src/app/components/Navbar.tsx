import React from 'react'
import Link from 'next/link'
const Navbar = () => {
  return (
    <div className='bg-gray-800 text-white p-4 flex justify-center gap-100'>
        <Link href="/">home page</Link>
        <Link href="/about">about page</Link>
        <Link href="/contact">contact page</Link>
    </div>
  )
}

export default Navbar