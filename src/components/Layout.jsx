import { useEffect } from 'react';
import { Link, Outlet } from 'react-router';
import { useUserContext } from '../hooks/contextHooks';
import Logout from './Logout';

const Layout = () => {
    const { user, handleAutoLogin } = useUserContext();

    useEffect(() => {
        handleAutoLogin();
    }, []);

    return (
        <div className="flex min-h-screen flex-col">
            <header className="border-b border-(--border) px-6 py-4">
                <nav className="flex flex-wrap items-center justify-between gap-4">
                    <ul className="m-0 flex list-none flex-wrap items-center gap-3 p-0 *:rounded-lg *:bg-(--accent-bg) *:px-3.5 *:py-2 *:font-medium *:text-(--text-h) *:transition hover:*:bg-(--accent-border)">
                        <li>
                            <Link to="/" className="text-inherit no-underline">
                                Home
                            </Link>
                        </li>
                        {user ? (
                            <>
                                <li>
                                    <Link to="/profile" className="text-inherit no-underline">
                                        Profile
                                    </Link>
                                </li>
                                <li>
                                    <Link to="/upload" className="text-inherit no-underline">
                                        Upload
                                    </Link>
                                </li>
                                <li>
                                    <Logout />
                                </li>
                            </>
                        ) : (
                            <li>
                                <Link to="/login" className="text-inherit no-underline">
                                    Login
                                </Link>
                            </li>
                        )}
                    </ul>
                    {user && (
                        <span className="text-sm text-(--text)">
              Logged in as <strong className="text-(--text-h)">{user.username}</strong>
            </span>
                    )}
                </nav>
            </header>

            <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-6">
                <Outlet />
            </main>
        </div>
    );
};

export default Layout;
