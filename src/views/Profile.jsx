import { useUserContext } from '../hooks/contextHooks';

const Profile = () => {
    const { user } = useUserContext();

    return (
        <div className="mx-auto mt-6 max-w-lg rounded-2xl border border-(--border) p-6 text-left shadow-sm">
            {user && (
                <>
                    <h1 className="mt-0 mb-6 border-b border-(--border) pb-4 text-3xl font-semibold text-(--text-h)">
                        Profile
                    </h1>
                    <div className="space-y-3 text-base">
                        <p className="rounded-lg bg-(--code-bg) px-4 py-3 text-(--text-h)">
                            <span className="font-semibold text-(--text)">Username:</span>{' '}
                            {user.username}
                        </p>
                        <p className="rounded-lg bg-(--code-bg) px-4 py-3 text-(--text-h)">
                            <span className="font-semibold text-(--text)">Email:</span>{' '}
                            {user.email}
                        </p>
                    </div>
                </>
            )}
        </div>
    );
};

export default Profile;
