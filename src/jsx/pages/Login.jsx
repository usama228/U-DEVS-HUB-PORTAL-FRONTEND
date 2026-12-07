import { useState } from 'react';
import PropTypes from 'prop-types';
import { connect, useDispatch } from 'react-redux';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { loadingToggleAction, loginAction } from '../../store/actions/AuthActions';
import Button from '../components/Auth/Button';
import FormField from '../components/Auth/FormField';
import logo from '../../assets/images/udevs-logo.jpeg';
import '../../assets/css/auth-theme.css';
import '../../assets/css/login.css';

function Login(props) {
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const dispatch = useDispatch();
	const navigate = useNavigate();
	const location = useLocation();

	function onLogin(event) {
		event.preventDefault();
		dispatch(loadingToggleAction(true));
		dispatch(loginAction(email, password, navigate, location.state?.from?.pathname));
	}

	return (
		<main className="login-page">
			<div className="login-sheet">
				<header className="login-header">
					<div className="login-header__content">
						<span className="login-badge">Auth · Login</span>
						<h1 className="login-title">Login</h1>
						<p className="login-description">
							Sign in to access your UDevs Hub account.
						</p>
					</div>
					<div className="login-header__logo">
						<img src={logo} alt="UDevs" />
					</div>
				</header>

				<section className="login-browser" aria-label="UDevs login">
					<div className="login-browser__bar">
						<div className="login-browser__dots" aria-hidden="true">
							<span /><span /><span />
						</div>
						<span className="login-browser__url">hub.udevspvtltd.com</span>
					</div>

					<div className="login-layout">
						<section className="login-welcome">
							<div className="login-welcome__logo">
								<img src={logo} alt="" />
							</div>
							<div className="login-welcome__content">
								<h2>Welcome back to UDevs Hub</h2>
								<p>Classes, attendance and recruitment in one place.</p>
							</div>
						</section>

						<section className="login-form-section">
							<div className="login-form-container">
								<h2 className="login-form-title">Log in</h2>
								<p className="login-form-description">Use the email you registered with.</p>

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

								<form onSubmit={onLogin}>
									<div className="login-fields">
										<FormField
											label="Email"
											name="email"
											type="email"
											placeholder="you@udevs.company"
											value={email}
											onChange={(event) => setEmail(event.target.value)}
											autoComplete="email"
											required
										/>
										<FormField
											label="Password"
											name="password"
											type="password"
											placeholder="Enter your password"
											value={password}
											onChange={(event) => setPassword(event.target.value)}
											autoComplete="current-password"
											required
										/>
									</div>
									<div className="login-submit">
										<Button type="submit" disabled={props.showLoading}>
											{props.showLoading ? 'Logging in...' : 'Log in'}
										</Button>
									</div>
									<div className="login-signup">
										<span>New here?</span>
										<Link to="/page-register">Create an account</Link>
									</div>
								</form>
							</div>
						</section>
					</div>
				</section>
			</div>
		</main>
	);
}

Login.propTypes = {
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
export default connect(mapStateToProps)(Login);
