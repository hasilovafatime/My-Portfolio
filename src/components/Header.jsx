import logo from '../assets/img/Adobe Express - file (3).png';
const Header = () => {
  return (
    <div>
      <header>
  <div className="boxall">
    <div className="logo">
      <img src={logo} />
    </div>
    <div className="text">
      <a href="#">hasilovafatime@gmail.com</a>
    </div>
    <div className="box">
      <ul>
        
        <li><a href="#hero">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#skills">Skills</a></li>
        <li><a href="#project">Projects</a></li>

        <li><a href="#contact">Contact</a></li>
      </ul>

    </div>
    <div className="drop ">
<div className="btn-group">
  <button type="button" className="btn  dropdown-toggle"  data-bs-toggle="dropdown" aria-expanded="false">
    <i className="fa-solid fa-bars"></i>
  </button>
  <ul className="dropdown-menu">
    <li><a className="dropdown-item" href="#hero">Home</a></li>
    <li><a className="dropdown-item" href="#about">About</a></li>
    <li><a className="dropdown-item" href="#skills">Skills</a></li>
    <li><a className="dropdown-item" href="#project">Projects</a></li>
    <li><a className="dropdown-item" href="#contact">Contact</a></li>

  </ul>
</div>

    </div>
    <div className="boxbutton">
      <button>Hire Me!</button>
    </div>
  </div>
</header>

    </div>
  )
}

export default Header