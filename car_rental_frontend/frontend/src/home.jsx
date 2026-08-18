import React, { useEffect, useState } from "react";
import "./home.css";
import api, { BASE_URL } from "./api";
import { useAuth } from "./AuthContext";
import { useNavigate } from "react-router-dom";

function Home() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  const [selectedCar, setSelectedCar] = useState(null);
  const [bookingDate, setBookingDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [phone, setPhone] = useState("");
  const [bookingError, setBookingError] = useState("");
  const [bookingSuccess, setBookingSuccess] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    api
      .get("/cars/")
      .then((response) => setCars(response.data))
      .catch((error) => {
        console.log("API Error:", error);
        setLoadError("Could not load cars from the server. Is the backend running?");
      })
      .finally(() => setLoading(false));
  }, []);

  const openBookingModal = (car) => {
    if (!isAuthenticated) {
      navigate("/");
      return;
    }
    setSelectedCar(car);
    setBookingDate("");
    setReturnDate("");
    setPhone((user && user.phone) || "");
    setBookingError("");
    setBookingSuccess("");
  };

  const closeModal = () => setSelectedCar(null);

  const submitBooking = async (e) => {
    e.preventDefault();
    setBookingError("");

    if (!bookingDate || !returnDate || !phone) {
      setBookingError("Please fill in all fields.");
      return;
    }

    setSubmitting(true);
    try {
      await api.post("/bookings/", {
        car: selectedCar.id,
        customer_name: `${user.first_name} ${user.last_name}`.trim() || user.username,
        email: user.email,
        phone,
        booking_date: bookingDate,
        return_date: returnDate,
      });
      setBookingSuccess("Booking confirmed! We'll be in touch shortly.");
      setTimeout(() => setSelectedCar(null), 1800);
    } catch (err) {
      const data = err.response && err.response.data;
      let message = "Could not create the booking. Please try again.";
      if (data) {
        const firstKey = Object.keys(data)[0];
        const value = data[firstKey];
        message = Array.isArray(value) ? value[0] : value;
      }
      setBookingError(message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {/* Hero Section */}
      <section className="bg-dark text-white py-5">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <h1 className="display-4 fw-bold">
                Drive Your Dream Car Today
              </h1>

              <p className="lead mt-3">
                Choose from luxury, premium, and economy cars at affordable
                prices with easy online booking.
              </p>

              <a href="#featured-cars" className="btn btn-warning btn-lg mt-3">
                Explore Cars
              </a>
            </div>

            <div className="col-lg-6 text-center">
              <img
                src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=900"
                alt="Car"
                className="img-fluid rounded shadow"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Cars */}
      <section className="py-5" id="featured-cars">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-bold">Featured Cars</h2>
            <p className="text-muted">
              Find the perfect car for your next journey.
            </p>
          </div>

          {loading && <p className="text-center">Loading cars...</p>}
          {loadError && <div className="alert alert-warning">{loadError}</div>}

          <div className="row g-4">
            {cars.map((car) => (
              <div className="col-md-4" key={car.id}>
                <div className="card h-100 shadow">
                  <img
                    src={car.image ? `${BASE_URL}${car.image}` : "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600"}
                    className="card-img-top"
                    alt={car.name}
                    style={{ height: "220px", objectFit: "cover" }}
                  />
                  <div className="card-body d-flex flex-column">
                    <h4>{car.name}</h4>
                    {car.brand && <p className="text-muted mb-1">{car.brand}</p>}

                    <p className="text-success fw-bold">
                      ₹{car.price} / Day
                    </p>

                    <p className="text-muted">
                      {car.transmission === "automatic" ? "Automatic" : "Manual"} • {car.seats} seats • {car.fuel_type}
                    </p>

                    {!car.is_available && (
                      <span className="badge bg-secondary mb-2 align-self-start">Unavailable</span>
                    )}

                    <button
                      className="btn btn-primary w-100 mt-auto"
                      disabled={!car.is_available}
                      onClick={() => openBookingModal(car)}
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Modal */}
      {selectedCar && (
        <div
          className="modal d-block"
          tabIndex="-1"
          style={{ background: "rgba(0,0,0,0.5)" }}
          onClick={closeModal}
        >
          <div className="modal-dialog modal-dialog-centered" onClick={(e) => e.stopPropagation()}>
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Book {selectedCar.name}</h5>
                <button type="button" className="btn-close" onClick={closeModal}></button>
              </div>
              <form onSubmit={submitBooking}>
                <div className="modal-body">
                  {bookingError && <div className="alert alert-danger py-2">{bookingError}</div>}
                  {bookingSuccess && <div className="alert alert-success py-2">{bookingSuccess}</div>}

                  <div className="mb-3">
                    <label className="form-label">Pickup Date</label>
                    <input
                      type="date"
                      className="form-control"
                      value={bookingDate}
                      onChange={(e) => setBookingDate(e.target.value)}
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Return Date</label>
                    <input
                      type="date"
                      className="form-control"
                      value={returnDate}
                      onChange={(e) => setReturnDate(e.target.value)}
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Phone Number</label>
                    <input
                      type="tel"
                      className="form-control"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-outline-secondary" onClick={closeModal}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary" disabled={submitting}>
                    {submitting ? "Booking..." : "Confirm Booking"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Home;
