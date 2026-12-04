
import { useState } from "react";
import "./Login.css";

function Login() {
  const [role, setRole] = useState("worker");
  const [page, setPage] = useState("login");

  const [form, setForm] = useState({
    name: "",
    mobile: "",
    password: "",
    location: "",
    skill: "",
    employerType: ""
  });

  const [message, setMessage] = useState("");

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!/^[6-9]\d{9}$/.test(form.mobile)) {
      setMessage("Please enter a valid 10-digit mobile number.");
      return;
    }

    if (form.password.length < 6) {
      setMessage("Password must contain at least 6 characters.");
      return;
    }

    if (page === "register" && !form.name.trim()) {
      setMessage("Please enter your name.");
      return;
    }

    if (page === "register") {
      setMessage(
        `Registration form completed for ${
          role === "worker" ? "Mazdoor" : "Employer"
        }. Backend connection is pending.`
      );
    } else {
      setMessage("Login UI is working. Backend authentication is pending.");
    }
  }

  return (
    <div className="auth-page">

      <div className="auth-left">
        <h1>Rozgaar Setu</h1>

        <h2>Kaam bhi, Rozgaar bhi!</h2>

        <p>
          Connecting workers with employers.
          Find work opportunities near your village
          and city.
        </p>

        <div className="auth-features">
          <p>✓ Find nearby jobs</p>
          <p>✓ Hire skilled workers</p>
          <p>✓ Daily wage opportunities</p>
        </div>
      </div>

      <div className="auth-right">

        <div className="auth-card">

          <h2>Welcome to Rozgaar Setu</h2>
          <p className="subtitle">
            Select your account type
          </p>

          <div className="role-selection">

            <button
              type="button"
              className={role === "worker" ? "role active" : "role"}
              onClick={() => {
                setRole("worker");
                setMessage("");
              }}
            >
              👷
              <span>Mazdoor</span>
              <small>Find Work</small>
            </button>

            <button
              type="button"
              className={role === "employer" ? "role active" : "role"}
              onClick={() => {
                setRole("employer");
                setMessage("");
              }}
            >
              🏢
              <span>Employer</span>
              <small>Give Work</small>
            </button>

          </div>

          <div className="auth-tabs">

            <button
              type="button"
              className={page === "login" ? "selected" : ""}
              onClick={() => {
                setPage("login");
                setMessage("");
              }}
            >
              Login
            </button>

            <button
              type="button"
              className={page === "register" ? "selected" : ""}
              onClick={() => {
                setPage("register");
                setMessage("");
              }}
            >
              Register
            </button>

          </div>

          <form onSubmit={handleSubmit}>

            {page === "register" && (
              <>
                <label>Full Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />

                <label>Location</label>
                <input
                  type="text"
                  name="location"
                  placeholder="Village / City / District"
                  value={form.location}
                  onChange={handleChange}
                  required
                />

                {role === "worker" ? (
                  <>
                    <label>Your Skill</label>
                    <select
                      name="skill"
                      value={form.skill}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select your skill</option>
                      <option value="Farmer">Farmer</option>
                      <option value="Painter">Painter</option>
                      <option value="Carpenter">Carpenter</option>
                      <option value="Mason">Mason</option>
                      <option value="Driver">Driver</option>
                      <option value="Other">Other</option>
                    </select>
                  </>
                ) : (
                  <>
                    <label>Employer Type</label>
                    <select
                      name="employerType"
                      value={form.employerType}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select employer type</option>
                      <option value="Farmer">Farmer</option>
                      <option value="Contractor">Contractor</option>
                      <option value="Shopkeeper">Shopkeeper</option>
                      <option value="Individual">Individual</option>
                    </select>
                  </>
                )}
              </>
            )}

            <label>Mobile Number</label>
            <input
              type="tel"
              name="mobile"
              placeholder="Enter 10 digit mobile number"
              value={form.mobile}
              onChange={handleChange}
              maxLength="10"
              required
            />

            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter password"
              value={form.password}
              onChange={handleChange}
              required
              minLength="6"
            />

            <button className="submit-btn" type="submit">
              {page === "login" ? "Login Now" : "Create Account"}
            </button>

            {message && (
              <p className="auth-message">{message}</p>
            )}

          </form>

          <p className="auth-footer">
            Rozgaar Setu | Empowering Rural India
          </p>

        </div>

      </div>

    </div>
  );
}

export default Login;
