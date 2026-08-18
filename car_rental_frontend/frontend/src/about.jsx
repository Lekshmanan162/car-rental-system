import React from "react";

function About() {
  return (
    <div className="container py-5">
      <div className="row align-items-center">

        {/* Left Side - Image */}
        <div className="col-lg-6 mb-4 mb-lg-0">
          <img
            src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800"
            alt="Car Rental"
            className="img-fluid rounded shadow-lg"
          />
        </div>

        {/* Right Side - Content */}
        <div className="col-lg-6">
          <span className="badge bg-primary mb-3 fs-6">
            About Our Company
          </span>

          <h2 className="fw-bold mb-3">
            Premium Car Rental Services
          </h2>

          <p className="text-muted fs-5">
            Welcome to <strong>Car Rental System</strong>, your trusted
            destination for premium and affordable vehicle rentals. We
            provide a seamless online booking experience with a wide range
            of vehicles for business trips, family vacations, and daily
            travel.
          </p>

          <p className="text-muted">
            Our fleet includes luxury cars, SUVs, sedans, hatchbacks,
            and economy vehicles that are regularly serviced and fully
            insured to ensure your safety and comfort.
          </p>

          {/* Features */}
          <div className="row mt-4">

            <div className="col-6 mb-3">
              <div className="card border-0 shadow-sm text-center p-3 h-100">
                <h3 className="text-primary fw-bold">500+</h3>
                <p className="mb-0">Happy Customers</p>
              </div>
            </div>

            <div className="col-6 mb-3">
              <div className="card border-0 shadow-sm text-center p-3 h-100">
                <h3 className="text-primary fw-bold">100+</h3>
                <p className="mb-0">Premium Cars</p>
              </div>
            </div>

            <div className="col-6">
              <div className="card border-0 shadow-sm text-center p-3 h-100">
                <h3 className="text-primary fw-bold">24/7</h3>
                <p className="mb-0">Customer Support</p>
              </div>
            </div>

            <div className="col-6">
              <div className="card border-0 shadow-sm text-center p-3 h-100">
                <h3 className="text-primary fw-bold">100%</h3>
                <p className="mb-0">Secure Booking</p>
              </div>
            </div>

          </div>

          <button className="btn btn-primary btn-lg mt-4 px-4">
            Explore Cars
          </button>

        </div>

      </div>
    </div>
  );
}

export default About;