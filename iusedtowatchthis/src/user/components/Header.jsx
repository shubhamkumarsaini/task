import { Link } from 'react-router';

function Header() {
  return (
    <header className="bg-body-tertiary">
      <div className="container">
        <nav className="navbar navbar-expand-lg py-0">
          <div className="container-fluid">
            <Link className="navbar-brand" to="/">
              <img src="/assets/img/logo-big-1.png" alt="Logo" />
            </Link>
            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
              <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="navbarSupportedContent">
              <ul className="navbar-nav m-auto mb-2 mb-lg-0">
                <li className="nav-item">
                  <Link className="nav-link active" to="/">Home</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/about-us">About Us</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/articles">Articles</Link>
                </li>
                <li className="nav-item dropdown">
                  <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                    Classic TV Shows
                  </a>
                  <ul className="dropdown-menu">
                    <li><Link className="dropdown-item" to="#">Airwolf</Link></li>
                    <li><Link className="dropdown-item" to="#">Animation</Link></li>
                    <li><Link className="dropdown-item" to="#">Battlestar Galactica</Link></li>
                    <li><Link className="dropdown-item" to="#">Blue Thunder</Link></li>
                    <li><Link className="dropdown-item" to="#">Cartoon</Link></li>
                    <li><Link className="dropdown-item" to="#">Charlie&apos;s Angels</Link></li>
                    <li><Link className="dropdown-item" to="#">CHIPs</Link></li>
                    <li><Link className="dropdown-item" to="#">Cover Up</Link></li>
                    <li><Link className="dropdown-item" to="#">View All</Link></li>
                  </ul>
                </li>
              </ul>
              <Link className="btn btn-outline-dark" to="#">Contact Us</Link>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}

export default Header;
