//Creating React components for NavBar
function NavBar(){
  return(
    <div className='NavBar'>
      <h1>Perfumy</h1>
      <div className='NavBar__pages'>
        <a href="/">Home |</a>
        <a href="/ProductSection"> Product |</a>
        <a href="/About"> About |</a>
        <a href="/contact"> Contact</a>
      </div>
    </div>
  )
}

export default NavBar;