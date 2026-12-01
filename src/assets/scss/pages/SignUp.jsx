import { useState } from "react";

import Button from "../components/Button";
import FormField from "../components/FormField";
import UploadBox from "../components/UploadBox";

import logo from "../../logo/logo.jpeg";
import "../../css/signup.css";

const SignUp = () => {
  const [selectedRole, setSelectedRole] = useState("Student");

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    guardianPhone: "",
    linkedin: "",
    cnic: "",
    password: "",
  });

  const [files, setFiles] = useState({
    photo: null,
    cnicFront: null,
    cnicBack: null,
  });

  const roles = ["Student", "Instructor", "HR", "Admin"];

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (key, e) => {
    setFiles((prev) => ({
      ...prev,
      [key]: e.target.files[0] || null,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Selected role:", selectedRole);
    console.log("Form data:", formData);
    console.log("Uploaded files:", files);

    // Connect your registration API here.
  };

  return (
    <div className="signup-page">

      {/* Page Header */}
      <header className="signup-header">

        <div className="signup-header__content">
          <span className="signup-badge">
            Auth · Sign up
          </span>

          <h1 className="signup-title">
            Sign up
          </h1>

          <p className="signup-description">
            Students and instructors register themselves. Name, LinkedIn,
            email, phone, guardian phone, CNIC and three images are required.
          </p>
        </div>

        <img
          src={logo}
          alt="UDevs Logo"
          className="signup-logo"
        />

      </header>

      {/* Browser Window */}
      <section className="signup-browser">

        <div className="signup-browser__bar">
          <div className="signup-browser__dots">
            <span></span>
            <span></span>
            <span></span>
          </div>

          <span className="signup-browser__url">
            hub.udevspvtltd.com
          </span>
        </div>

        {/* Registration Form */}
        <div className="signup-form-container">

          <h2 className="signup-form-title">
            Create your account
          </h2>

          <form onSubmit={handleSubmit}>

            {/* Role Selection */}
            <div className="signup-roles">

              {roles.map((role) => (
                <button
                  key={role}
                  type="button"
                  className={`signup-role ${
                    selectedRole === role ? "active" : ""
                  }`}
                  onClick={() => setSelectedRole(role)}
                  aria-pressed={selectedRole === role}
                >
                  {role}
                </button>

              ))}

            </div>

            {/* Form Fields */}
            <div className="signup-fields">

              <FormField
                label="Full name"
                name="fullName"
                type="text"
                placeholder="Ayesha Khan"
                value={formData.fullName}
                onChange={handleChange}
                autoComplete="name"
                required
              />

              <FormField
                label="Email"
                name="email"
                type="email"
                placeholder="ayesha@mail.com"
                value={formData.email}
                onChange={handleChange}
                autoComplete="email"
                required
              />

              <FormField
                label="Phone number"
                name="phone"
                type="tel"
                placeholder="0324 9351851"
                value={formData.phone}
                onChange={handleChange}
                autoComplete="tel"
                required
              />

              <FormField
                label="Guardian phone number"
                name="guardianPhone"
                type="tel"
                placeholder="0300 0000000"
                value={formData.guardianPhone}
                onChange={handleChange}
                required
              />

              <FormField
                label="LinkedIn profile link"
                name="linkedin"
                type="url"
                placeholder="linkedin.com/in/yourname"
                value={formData.linkedin}
                onChange={handleChange}
                required
              />

              <FormField
                label="CNIC number"
                name="cnic"
                type="text"
                placeholder="35202-0000000-0"
                value={formData.cnic}
                onChange={handleChange}
                required
              />

              <div className="signup-password">
                <FormField
                  label="Password"
                  name="password"
                  type="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  autoComplete="new-password"
                  required
                />
              </div>

            </div>

            {/* Document Uploads */}
            <div className="signup-uploads">

              <UploadBox
                label="Upload your photo"
                accept="image/*"
                onChange={(e) => handleFileChange("photo", e)}
              />

              <UploadBox
                label="CNIC front"
                accept="image/*"
                onChange={(e) => handleFileChange("cnicFront", e)}
              />

              <UploadBox
                label="CNIC back"
                accept="image/*"
                onChange={(e) => handleFileChange("cnicBack", e)}
              />

            </div>

            {/* Submit */}
            <div className="signup-submit">

              <Button
                variant="primary"
                type="submit"
              >
                Register
              </Button>

            </div>

          </form>

        </div>

      </section>

    </div>
  );
};

export default SignUp;