import { useState } from "react";
import api from "./api";

function Contact() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState({ type: "", text: "" });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: "", text: "" });

    if (!fullName || !email || !subject || !message) {
      setStatus({ type: "danger", text: "Please fill in all fields." });
      return;
    }

    setSubmitting(true);
    try {
      await api.post("/contact/", {
        full_name: fullName,
        email,
        subject,
        message,
      });
      setStatus({ type: "success", text: "Your message has been sent. We'll get back to you soon!" });
      setFullName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch (err) {
      setStatus({ type: "danger", text: "Something went wrong. Please try again." });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-light py-5">
      <div className="container">

        {/* Heading */}
        <div className="text-center mb-5">
          <h1 className="fw-bold text-primary">Contact Us</h1>
          <p className="text-muted fs-5">
            We'd love to hear from you. Get in touch with our team for
            bookings, support, or any questions.
          </p>
        </div>

        <div className="row g-4">

          {/* Contact Information */}
          <div className="col-lg-5">
            <div className="card border-0 shadow-lg h-100">
              <div className="card-body p-4">

                <h3 className="fw-bold text-dark mb-4">
                  Get In Touch
                </h3>

                <div className="d-flex align-items-start mb-4">
                  <i className="bi bi-geo-alt-fill text-primary fs-3 me-3"></i>
                  <div>
                    <h5>Address</h5>
                    <p className="text-muted mb-0">
                      123 Car Rental Street,
                      Chennai, Tamil Nadu, India
                    </p>
                  </div>
                </div>

                <div className="d-flex align-items-start mb-4">
                  <i className="bi bi-telephone-fill text-success fs-3 me-3"></i>
                  <div>
                    <h5>Phone</h5>
                    <p className="text-muted mb-0">
                      +91 98765 43210
                    </p>
                  </div>
                </div>

                <div className="d-flex align-items-start mb-4">
                  <i className="bi bi-envelope-fill text-danger fs-3 me-3"></i>
                  <div>
                    <h5>Email</h5>
                    <p className="text-muted mb-0">
                      support@carrental.com
                    </p>
                  </div>
                </div>

                <div className="d-flex align-items-start">
                  <i className="bi bi-clock-fill text-warning fs-3 me-3"></i>
                  <div>
                    <h5>Working Hours</h5>
                    <p className="text-muted mb-0">
                      Monday - Sunday<br />
                      8:00 AM - 10:00 PM
                    </p>
                  </div>
                </div>

              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="col-lg-7">
            <div className="card border-0 shadow-lg">
              <div className="card-body p-4">

                <h3 className="fw-bold mb-4">
                  Send Us a Message
                </h3>

                {status.text && (
                  <div className={`alert alert-${status.type}`}>{status.text}</div>
                )}

                <form onSubmit={handleSubmit}>

                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <input
                        type="text"
                        className="form-control form-control-lg"
                        placeholder="Full Name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                      />
                    </div>

                    <div className="col-md-6 mb-3">
                      <input
                        type="email"
                        className="form-control form-control-lg"
                        placeholder="Email Address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="mb-3">
                    <input
                      type="text"
                      className="form-control form-control-lg"
                      placeholder="Subject"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                    />
                  </div>

                  <div className="mb-4">
                    <textarea
                      rows="6"
                      className="form-control"
                      placeholder="Write your message..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary btn-lg px-5"
                    disabled={submitting}
                  >
                    <i className="bi bi-send-fill me-2"></i>
                    {submitting ? "Sending..." : "Send Message"}
                  </button>

                </form>

              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Contact;
