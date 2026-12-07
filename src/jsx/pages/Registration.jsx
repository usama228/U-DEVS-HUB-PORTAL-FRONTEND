import { useState } from 'react';
import PropTypes from 'prop-types';
import { Link, useNavigate } from 'react-router-dom';
import { connect, useDispatch } from 'react-redux';
import { loadingToggleAction, signupAction } from '../../store/actions/AuthActions';
import Button from '../components/Auth/Button';
import FormField from '../components/Auth/FormField';
import logo from '../../assets/images/udevs-logo.jpeg';
import '../../assets/css/auth-theme.css';
import '../../assets/css/signup.css';

function Register(props) {
  const [selectedRole, setSelectedRole] = useState('Student');
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    guardianPhone: '',
    linkedin: '',
    cnic: '',
    password: '',
  });
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const roles = ['Student', 'Instructor', 'HR', 'Admin'];

  function onSignUp(event) {
    event.preventDefault();
    dispatch(loadingToggleAction(true));
    dispatch(signupAction(formData.email, formData.password, navigate));
  }

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
  }

  return (
    <main className="signup-page">
      <header className="signup-header">
        <div className="signup-header__content">
          <span className="signup-badge">Auth · Sign up</span>
          <h1 className="signup-title">Sign up</h1>
          <p className="signup-description">
            Create your UDevs Hub account and share your profile details.
          </p>
        </div>
        <img src={logo} alt="UDevs" className="signup-logo" />
      </header>

      <section className="signup-browser" aria-label="UDevs registration">
        <div className="signup-browser__bar">
          <div className="signup-browser__dots" aria-hidden="true">
            <span /><span /><span />
          </div>
          <span className="signup-browser__url">hub.udevspvtltd.com</span>
        </div>

        <div className="signup-form-container">
          <h2 className="signup-form-title">Create your account</h2>
          {props.errorMessage && (
            <div className="auth-feedback auth-feedback--error" role="alert">
              {props.errorMessage}
            </div>
          )}
          {props.successMessage && (
            <div className="auth-feedback auth-feedback--success" role="status">
              {props.successMessage}
            </div>
          )}
          <form onSubmit={onSignUp}>
            <div className="auth-feedback signup-notice" role="note">
              Only email and password are currently saved to Firebase. Profile
              details, selected role, and documents are not saved yet.
            </div>
            <div className="signup-roles" aria-label="Select your role">
              {roles.map((role) => (
                <button
                  key={role}
                  type="button"
                  className={`signup-role ${selectedRole === role ? 'active' : ''}`}
                  onClick={() => setSelectedRole(role)}
                  aria-pressed={selectedRole === role}
                >
                  {role}
                </button>
              ))}
            </div>
            <div className="signup-fields">
              <FormField
                label="Full name"
                name="fullName"
                type="text"
                placeholder="Your full name"
                value={formData.fullName}
                onChange={handleChange}
                autoComplete="name"
              />
              <FormField
                label="Email"
                name="email"
                type="email"
                placeholder="you@udevs.company"
                value={formData.email}
                onChange={handleChange}
                autoComplete="email"
                required
              />
              <FormField
                label="Phone number"
                name="phone"
                type="tel"
                placeholder="Your phone number"
                value={formData.phone}
                onChange={handleChange}
                autoComplete="tel"
              />
              <FormField
                label="Guardian phone number"
                name="guardianPhone"
                type="tel"
                placeholder="Guardian phone number"
                value={formData.guardianPhone}
                onChange={handleChange}
              />
              <FormField
                label="LinkedIn profile"
                name="linkedin"
                type="url"
                placeholder="https://linkedin.com/in/yourname"
                value={formData.linkedin}
                onChange={handleChange}
                autoComplete="url"
              />
              <FormField
                label="CNIC number"
                name="cnic"
                type="text"
                placeholder="35202-0000000-0"
                value={formData.cnic}
                onChange={handleChange}
              />
              <div className="signup-password">
                <FormField
                  label="Password"
                  name="password"
                  type="password"
                  placeholder="Create a password"
                  value={formData.password}
                  onChange={handleChange}
                  autoComplete="new-password"
                  required
                />
              </div>
            </div>
            <div className="signup-uploads">
              <label className="signup-upload">
                <span>Upload your photo</span>
                <input type="file" accept="image/*" aria-label="Upload your photo" />
              </label>
              <label className="signup-upload">
                <span>CNIC front</span>
                <input type="file" accept="image/*" aria-label="Upload CNIC front" />
              </label>
              <label className="signup-upload">
                <span>CNIC back</span>
                <input type="file" accept="image/*" aria-label="Upload CNIC back" />
              </label>
            </div>
            <div className="signup-submit">
              <Button type="submit" disabled={props.showLoading}>
                {props.showLoading ? 'Creating account...' : 'Register'}
              </Button>
            </div>
          </form>
          <p className="signup-existing-account">
            Already have an account? <Link to="/login">Sign in</Link>
          </p>
        </div>
      </section>
    </main>
  );
};

Register.propTypes = {
  errorMessage: PropTypes.string,
  successMessage: PropTypes.string,
  showLoading: PropTypes.bool,
};

const mapStateToProps = (state) => {
  return {
    errorMessage: state.auth.errorMessage,
    successMessage: state.auth.successMessage,
    showLoading: state.auth.showLoading,
  };
};

export default connect(mapStateToProps)(Register);

