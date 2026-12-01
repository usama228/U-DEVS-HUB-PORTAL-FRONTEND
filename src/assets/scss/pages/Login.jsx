// import { useState } from "react";
// import { Link } from "react-router-dom";

// import Button from "../components/Button";
// import FormField from "../components/FormField";

// import logo from "../../logo/logo.jpeg";
// import "../../css/login.css";

// const Login = () => {
//   const [selectedRole, setSelectedRole] = useState("Student");

//   const [formData, setFormData] = useState({
//     email: "",
//     password: "",
//   });

//   const roles = ["Student", "Instructor", "HR", "Admin"];

//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     console.log("Login details:", formData);
//     console.log("Selected role:", selectedRole);

//     // Connect your login API here.
//   };

//   return (
//     <main className="login-page">

//       {/* Page Header */}
//       <header className="login-header">

//         <div className="login-header__content">
//           <span className="login-badge">
//             Auth · Login
//           </span>

//           <h1 className="login-title">
//             Login
//           </h1>

//           <p className="login-description">
//             One login for every role. Role is read from the account, so each
//             person lands on their own dashboard.
//           </p>
//         </div>

//         <img
//           src={logo}
//           alt="UDevs Logo"
//           className="login-header__logo"
//         />

//       </header>

//       {/* Browser Window */}
//       <section className="login-browser">

//         {/* Browser Bar */}
//         <div className="login-browser__bar">

//           <div className="login-browser__dots">
//             <span></span>
//             <span></span>
//             <span></span>
//           </div>

//           <span className="login-browser__url">
//             hub.udevspvtltd.com
//           </span>

//         </div>

//         {/* Login Layout */}
//         <div className="login-layout">

//           {/* Left Gradient Panel */}
//           <section className="login-welcome">

//             <div className="login-welcome__logo">
//               <img
//                 src={logo}
//                 alt="UDevs Logo"
//               />
//             </div>

//             <div className="login-welcome__content">

//               <h2>
//                 Welcome back to UDevs Hub
//               </h2>

//               <p>
//                 Classes, attendance and recruitment in one place.
//               </p>

//             </div>

//           </section>

//           {/* Right Login Form */}
//           <section className="login-form-section">

//             <div className="login-form-container">

//               <h2 className="login-form-title">
//                 Log in
//               </h2>

//               <p className="login-form-description">
//                 Use the email you registered with.
//               </p>

//               <form onSubmit={handleSubmit}>

//                 {/* Role Chips */}
//                 <div className="login-roles">

//                   {roles.map((role) => (
//                     <button
//                       key={role}
//                       type="button"
//                       className={`login-role ${
//                         selectedRole === role ? "active" : ""
//                       }`}
//                       onClick={() => setSelectedRole(role)}
//                       aria-pressed={selectedRole === role}
//                     >
//                       {role}
//                     </button>
//                   ))}

//                 </div>

//                 {/* Email */}
//                 <div className="login-fields">

//                   <FormField
//                     label="Email"
//                     name="email"
//                     type="email"
//                     placeholder="you@udevs.company"
//                     value={formData.email}
//                     onChange={handleChange}
//                     autoComplete="email"
//                     required
//                   />

//                   {/* Password */}
//                   <FormField
//                     label="Password"
//                     name="password"
//                     type="password"
//                     placeholder="Enter your password"
//                     value={formData.password}
//                     onChange={handleChange}
//                     autoComplete="current-password"
//                     required
//                   />

//                 </div>

//                 {/* Login Button */}
//                 <div className="login-submit">

//                   <Button
//                     variant="primary"
//                     type="submit"
//                   >
//                     Log in
//                   </Button>

//                 </div>

//                 {/* Sign Up Link */}
//                 <div className="login-signup">

//                   <span>New here?</span>

//                   <Link to="/signup">
//                     Create an account
//                   </Link>

//                 </div>

//               </form>

//             </div>

//           </section>

//         </div>

//       </section>

//     </main>
//   );
// };

// export default Login;


import { useState } from "react";
import { Link } from "react-router-dom";

import Button from "../components/Button";

import logo from "../../logo/logo.jpeg";
import "../../css/login.css";

const Login = () => {
  const [selectedRole, setSelectedRole] = useState("Student");

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const roles = ["Student", "Instructor", "HR", "Admin"];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Login details:", formData);
    console.log("Selected role:", selectedRole);
    // Connect your login API here.
  };

  return (
    <main className="login-page">
      <div className="login-sheet">
        {/* Page Header */}
        <header className="login-header">
          <div className="login-header__content">
            <span className="login-badge">Auth · Login</span>
            <h1 className="login-title">Login</h1>
            <p className="login-description">
              One login for every role. Role is read from the account, so each
              person lands on their own dashboard.
            </p>
          </div>

          <img src={logo} alt="UDevs Logo" className="login-header__logo" />
        </header>

        {/* Browser Window */}
        <section className="login-browser">
          <div className="login-browser__bar">
            <div className="login-browser__dots">
              <span></span>
              <span></span>
              <span></span>
            </div>
            <span className="login-browser__url">hub.udevspvtltd.com</span>
          </div>

          <div className="login-layout">
            {/* Left Gradient Panel */}
            <section className="login-welcome">
              <div className="login-welcome__logo">
                <img src={logo} alt="UDevs Logo" />
              </div>

              <div className="login-welcome__content">
                <h2>Welcome back to UDevs Hub</h2>
                <p>Classes, attendance and recruitment in one place.</p>
              </div>
            </section>

            {/* Right Login Form */}
            <section className="login-form-section">
              <div className="login-form-container">
                <h2 className="login-form-title">Log in</h2>
                <p className="login-form-description">
                  Use the email you registered with.
                </p>

                <form onSubmit={handleSubmit}>
                  <div className="login-roles">
                    {roles.map((role) => (
                      <button
                        key={role}
                        type="button"
                        className={`login-role ${
                          selectedRole === role ? "active" : ""
                        }`}
                        onClick={() => setSelectedRole(role)}
                        aria-pressed={selectedRole === role}
                      >
                        {role}
                      </button>
                    ))}
                  </div>

                  <div className="login-fields">
                    <label className="login-field">
                      <span className="login-field__label">Email</span>
                      <input
                        className="login-field__input"
                        name="email"
                        type="email"
                        placeholder="you@udevs.company"
                        value={formData.email}
                        onChange={handleChange}
                        autoComplete="email"
                        required
                      />
                    </label>

                    <label className="login-field">
                      <span className="login-field__label">Password</span>
                      <input
                        className="login-field__input"
                        name="password"
                        type="password"
                        placeholder="Enter your password"
                        value={formData.password}
                        onChange={handleChange}
                        autoComplete="current-password"
                        required
                      />
                    </label>
                  </div>

                  <div className="login-submit">
                    <Button variant="primary" type="submit">
                      Log in
                    </Button>
                  </div>

                  <div className="login-signup">
                    <span>New here?</span>
                    <Link to="/signup">Create an account</Link>
                  </div>
                </form>
              </div>
            </section>
          </div>
        </section>
      </div>
    </main>
  );
};

export default Login;