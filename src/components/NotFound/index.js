import React from 'react'
import { NavLink } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className='notFoundPage'>
        <div className='notFoundPageInner'>
       
        <span className='notFoundPageInnerA'>404</span>
        <NavLink to='/' className='notFoundPageInnerB'>The page you're looking for does not exist. <span>Click here to navigate home.</span></NavLink>
        </div>
    </div>
  )
}
