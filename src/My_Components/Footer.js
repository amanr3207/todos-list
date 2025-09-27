import React from 'react'
// import './footer.css' (this is the way to add css in react)

const Footer = () => {
  // let footerStyle={
  //   position:" relative",
  //    top: "70vh", 
  //    width:"100%",
  //    border: "2px solid red"
  // }
  return (
    <footer className='bg-dark text-light py-3 ' >
      <p className='text-center'>
        Copyright &copy; MyTodoslist.com
        <br/>by: Aman Raj
      </p>
    </footer>
  )
}

export default Footer
