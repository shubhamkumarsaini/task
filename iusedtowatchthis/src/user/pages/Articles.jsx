import { Link } from "react-router";

const Articles = () => {
  return (
    <section className="topSpacing">
      <div className="container">
        <div className="title shadow">
          <h2 className="fw-bold">Articles</h2>
        </div>
        <div className="pt-5">
          <div className="row">
            <div className="col-lg-4">
              <div className="col pb-3">
                <article className="card border-0 shadow-sm h-100 d-flex flex-column">
                  <div className="position-relative">
                    <img
                      src="/assets/img/iutwtTV-960x650.png"
                      className="card-img-top"
                      alt="Image"
                    />
                  </div>
                  <div className="card-body pb-4">
                    <div className="d-flex align-items-center justify-content-between mb-3">
                      <Link 
                        to="#"
                        className="badge fs-sm text-nav bg-secondary text-decoration-none"
                      >
                        TV
                      </Link>
                      <span className="fs-sm text-muted">Jan 01, 2025</span>
                    </div>
                    <h3 className="h5 mb-2">
                      <Link to="/articledetails">The Top 10 TV Show Catchphrases of the 70s and 80s</Link>
                    </h3>
                    <p>
                      Ah, the 1970s and 1980s. A time when hair was big, fashion
                      was questionable, and television was full of characters who
                      could capture your heart—or at
                    </p>
                    <Link className="btn btn-outline-dark" to="#">
                      Read more
                    </Link>
                  </div>
                </article>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="col pb-3">
                <article className="card border-0 shadow-sm h-100 d-flex flex-column">
                  <div className="position-relative">
                    <img
                      src="/assets/img/magnum-car-960x733.jpeg"
                      className="card-img-top"
                      alt="Image"
                    />
                  </div>
                  <div className="card-body pb-4">
                    <div className="d-flex align-items-center justify-content-between mb-3">
                      <a
                        to="#"
                        className="badge fs-sm text-nav bg-secondary text-decoration-none"
                      >
                        TV
                      </a>
                      <span className="fs-sm text-muted">Jan 01, 2025</span>
                    </div>
                    <h3 className="h5 mb-2">
                      <Link to="/articledetails">The Top 10 Cars from 70s and 80s TV Shows</Link>
                    </h3>
                    <p>
                      TV in the ‘70s and ‘80s gave us some truly unforgettable
                      characters, but let’s be real—their cars were the real stars
                      that kept us tuning in.
                    </p>
                    <Link className="btn btn-outline-dark" to="#">
                      Read more
                    </Link>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Articles;
