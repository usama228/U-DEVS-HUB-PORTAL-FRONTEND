import React, { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../../assets/logo/logo.jpeg";

const Registration = () => {
  const [selectedRole, setSelectedRole] = useState("Student");

  const roles = ["Student", "Instructor", "HR", "Admin"];

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Selected Role:", selectedRole);
  };

  return (
    <>
      <style>{`
        .registration-page {
          max-width: 1280px;
          min-height: 100vh;
          margin: auto;
          padding: 18px 52px;
          background: var(--ud-surface);
        }

        /* Header */
        .registration-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          margin-bottom: 16px;
        }

        .registration-header h1 {
          margin: 10px 0 4px;
          font-size: 28px;
          font-weight: 800;
          color: var(--ud-navy);
        }

        .registration-header p {
          margin: 0;
          color: var(--ud-text-muted);
        }

        /* Header Logo Container */
        .registration-header-logo-box {
          width: 150px;
          height: 75px;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .registration-header-logo {
          width: 100%;
          height: 100%;
          object-fit: contain;
          display: block;
          transform: scale(3.2);
        }

        /* Browser Card */
        .registration-browser {
          overflow: hidden;
          border: 1px solid var(--ud-border);
          border-radius: var(--radius-panel);
          background: var(--ud-surface);
          box-shadow: var(--shadow-card);
        }

        .registration-browser-bar {
          display: flex;
          align-items: center;
          gap: 12px;
          height: 30px;
          padding: 0 12px;
          background: #edf3f8;
          color: var(--ud-text-muted);
          font-size: 11px;
        }

        .browser-dots {
          display: flex;
          gap: 6px;
        }

        .browser-dots span {
          width: 9px;
          height: 9px;
          border-radius: 50%;
          background: #c6d3e1;
        }

        /* Main Content */
        .registration-content {
          display: grid;
          grid-template-columns: 47% 53%;
          min-height: 618px;
        }

        /* Welcome Panel */
        .registration-welcome {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          min-height: 700px;
          padding: 44px;
          border-radius: 0;
        }

        .registration-welcome::after {
          display: none;
        }

        /* Welcome Logo Container */
        .registration-logo-box {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 180px;
          height: 90px;
          padding: 0;
          overflow: hidden;
          border-radius: var(--radius-panel);
          background: white;
        }

        .registration-logo-box img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          display: block;
          padding-top:8px;
          transform: scale(3.2);
        }

        .registration-welcome-text h2 {
          max-width: 450px;
          margin-bottom: 10px;
          color: white;
          font-size: 32px;
          font-weight: 700;
          line-height: 1.3;
        }

        .registration-welcome-text p {
          margin: 0;
          color: white;
          font-size: 13px;
        }

        /* Registration Form */
        .registration-form-section {
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 40px;
          background: var(--ud-surface);
        }

        .registration-form-container {
          width: 100%;
          max-width: 463px;
        }

        .registration-form-container h2 {
          margin-bottom: 16px;
          color: var(--ud-navy);
          font-size: 23px;
          font-weight: 700;
        }

        .registration-description {
          margin-bottom: 16px;
          color: var(--ud-text-muted);
          font-size: 13px;
        }

        /* Role Selection */
        .registration-roles {
          display: flex;
          flex-wrap: wrap;
          gap: 5px;
          margin-bottom: 14px;
        }

        .registration-role {
          padding: 4px 11px;
          border: 1px solid var(--ud-border);
          border-radius: 20px;
          background: white;
          color: var(--ud-text-muted);
          font-family: var(--font-family-base);
          font-size: 11px;
          font-weight: 600;
          cursor: pointer;
        }

        .registration-role.active {
          border-color: var(--ud-ice);
          background: var(--ud-ice);
          color: var(--ud-ocean);
        }

        /* Form Fields */
        .registration-field {
          margin-bottom: 14px;
        }

        .registration-field .ud-input {
          min-height: 55px;
          padding: 10px 13px;
        }

        .registration-submit {
          width: 100%;
          min-height: 44px;
          font-size: 12px;
        }

        /* Footer */
        .registration-footer {
          margin-top: 15px;
          color: var(--ud-text-muted);
          font-size: 12px;
          text-align: center;
        }

        .registration-footer a {
          color: var(--ud-ocean);
          text-decoration: underline;
        }

        /* Tablet */
        @media (max-width: 900px) {
          .registration-page {
            padding: 20px;
          }

          .registration-content {
            grid-template-columns: 1fr;
          }

          .registration-welcome {
            min-height: 300px;
            padding: 30px;
          }

          .registration-form-section {
            padding: 40px 25px;
          }
        }

        /* Mobile */
        @media (max-width: 600px) {
          .registration-page {
            padding: 16px;
          }

          .registration-header {
            align-items: flex-start;
          }

          .registration-header-logo-box {
            width: 100px;
            height: 55px;
          }

          .registration-header h1 {
            font-size: 24px;
          }

          .registration-welcome {
            min-height: 250px;
            padding: 24px;
          }

          .registration-logo-box {
            width: 150px;
            height: 75px;
          }

          .registration-welcome-text h2 {
            font-size: 25px;
          }

          .registration-form-section {
            padding: 30px 20px;
          }
        }
      `}</style>

      <div className="registration-page">

        {/* Page Heading and Header Logo */}
        <div className="registration-header">
          <div>
            <span className="ud-chip ud-chip--info">
              Auth : Registration
            </span>

            <h1>Registration</h1>

            <p>
              One registration for every role. Role is read from the account,
              so each person lands on their own dashboard.
            </p>
          </div>

          <div className="registration-header-logo-box">
            <img
              src={logo}
              alt="UDevs Logo"
              className="registration-header-logo"
            />
          </div>
        </div>

        {/* Browser-style Registration Card */}
        <div className="registration-browser">

          {/* Browser Header */}
          <div className="registration-browser-bar">
            <div className="browser-dots">
              <span></span>
              <span></span>
              <span></span>
            </div>

            <span>hub.udevspvtltd.com</span>
          </div>

          <div className="registration-content">

            {/* Left Welcome Panel */}
            <div className="registration-welcome ud-gradient-panel">

              {/* Welcome Panel Logo */}
              <div className="registration-logo-box">
                <img src={logo} alt="UDevs Logo" />
              </div>

              <div className="registration-welcome-text">
                <h2>Welcome to UDevs Hub</h2>

                <p>
                  Classes, attendance and recruitment in one place.
                </p>
              </div>
            </div>

            {/* Right Registration Form */}
            <div className="registration-form-section">
              <div className="registration-form-container">

                <h2>Registration</h2>

                <p className="registration-description">
                  Create your account to get started.
                </p>

                {/* Account Role Selection */}
                <div className="registration-roles">
                  {roles.map((role) => (
                    <button
                      key={role}
                      type="button"
                      className={`registration-role ${
                        selectedRole === role ? "active" : ""
                      }`}
                      onClick={() => setSelectedRole(role)}
                    >
                      {role}
                    </button>
                  ))}
                </div>

                {/* Registration Fields */}
                <form onSubmit={handleSubmit}>

                  <div className="ud-field registration-field">
                    <label className="ud-label" htmlFor="email">
                      Email
                    </label>

                    <input
                      className="ud-input"
                      id="email"
                      type="email"
                      placeholder="you@udevs.company"
                      required
                    />
                  </div>

                  <div className="ud-field registration-field">
                    <label className="ud-label" htmlFor="password">
                      Password
                    </label>

                    <input
                      className="ud-input"
                      id="password"
                      type="password"
                      placeholder="Enter your password"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="ud-button ud-button--primary registration-submit"
                  >
                    Register
                  </button>

                </form>

                {/* Login Redirect */}
                <div className="registration-footer">
                  Already registered? <Link to="/login">Log in</Link>
                </div>

              </div>
            </div>

          </div>
        </div>
      </div>
    </>
  );
};

export default Registration;
