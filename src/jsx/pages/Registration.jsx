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
  const [formData, setFormData] = useState({ email: '', password: '' });
  const dispatch = useDispatch();
  const navigate = useNavigate();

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
            Create your UDevs Hub account with your email and password.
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
            <div className="signup-fields">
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

