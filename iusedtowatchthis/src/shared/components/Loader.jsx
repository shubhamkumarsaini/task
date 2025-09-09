// import React from 'react'
import './Loader.css'

const Loader = () => {
  return (
    <div id="loader">
    <div className="loader-spin">
       <div className="spinner-border text-warning" role="status">
          <span className="visually-hidden ">Loading...</span>
       </div>
    </div>
 </div>
  )
}

export default Loader
