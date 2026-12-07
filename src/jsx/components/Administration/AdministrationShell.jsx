import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import logo from '../../../assets/images/udevs-logo.jpeg';
import LogoutPage from '../../layouts/nav/Logout';

const navigation = [
    { title: 'Overview', to: '/dashboard' },
    { title: 'Users', to: '/student' },
    { title: 'Courses' },
    { title: 'Classes' },
    { title: 'Enrollments', to: '/enrollments' },
    { title: 'Attendance', to: '/attendance' },
    { title: 'Recruitment' },
    { title: 'Activity log', to: '/activity' },
];

export default function AdministrationShell({ title, description, activePage, action, children, workspaceTitle }) {
    return (
        <main className="admin-portal">
            <section className="admin-portal__page">
                <header className="admin-portal__intro">
                    <div>
                        <span className="admin-page__eyebrow">Admin · {title}</span>
                        <h1>{title}</h1>
                        <p>{description}</p>
                    </div>
                    <img src={logo} alt="UDevs" />
                </header>

                <section className="admin-browser" aria-label={`${title} admin page`}>
                    <div className="admin-browser__bar" aria-hidden="true">
                        <span className="admin-browser__dots"><i /><i /><i /></span>
                        <span>hub.udevspvtltd.com</span>
                    </div>

                    <div className="admin-browser__layout">
                        <aside className="admin-sidebar">
                            <Link className="admin-sidebar__brand" to="/dashboard" aria-label="UDevs home">
                                <img src={logo} alt="UDevs" />
                            </Link>
                            <nav className="admin-sidebar__nav" aria-label="Admin navigation">
                                {navigation.map((item) => {
                                    const className = `admin-sidebar__link${activePage === item.title ? ' is-active' : ''}`;
                                    return item.to ? (
                                        <Link
                                            key={item.title}
                                            className={className}
                                            to={item.to}
                                            aria-current={activePage === item.title ? 'page' : undefined}
                                        >
                                            <span aria-hidden="true" />
                                            {item.title}
                                        </Link>
                                    ) : (
                                        <span key={item.title} className={className} aria-disabled="true">
                                            <span aria-hidden="true" />
                                            {item.title}
                                        </span>
                                    );
                                })}
                            </nav>
                            <div className="admin-sidebar__logout">
                                <LogoutPage />
                            </div>
                        </aside>

                        <div className="admin-browser__content">
                            <header className="admin-appbar">
                                <h2>{workspaceTitle || title}</h2>
                                <div className="admin-appbar__account">
                                    {action}
                                    <span className="admin-role">admin</span>
                                    <span className="admin-account-avatar" aria-hidden="true" />
                                    <span className="admin-account-name">Usama</span>
                                </div>
                            </header>
                            <div className="admin-workspace">{children}</div>
                        </div>
                    </div>
                </section>
            </section>
        </main>
    );
}

AdministrationShell.propTypes = {
    title: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    activePage: PropTypes.string.isRequired,
    action: PropTypes.node,
    children: PropTypes.node.isRequired,
    workspaceTitle: PropTypes.string,
};
