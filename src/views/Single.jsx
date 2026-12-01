import { useLocation, useNavigate } from 'react-router';
import Likes from '../components/Likes';

const Single = () => {
    const { state } = useLocation();
    const navigate = useNavigate();
    const item = state;

    const buttonClass =
        'cursor-pointer rounded-md bg-(--accent-bg) px-3.5 py-1.5 text-sm font-medium text-(--text-h) transition hover:bg-(--accent-border)';

    if (!item) {
        return (
            <div className="mx-auto mt-8 max-w-md rounded-xl border border-(--border) p-6 text-center">
                <p className="mb-4 text-(--text)">No media item selected.</p>
                <button
                    type="button"
                    onClick={() => navigate(-1)}
                    className={buttonClass}
                >
                    Go back
                </button>
            </div>
        );
    }

    return (
        <div className="mx-auto max-w-3xl space-y-4 rounded-2xl border border-(--border) p-6">
            <button
                type="button"
                onClick={() => navigate(-1)}
                className={buttonClass}
            >
                Go back
            </button>

            <h3 className="text-2xl font-semibold text-(--text-h)">
                {item.title}
            </h3>
            <p className="text-sm text-(--text)">Owner: {item.username}</p>

            {item.media_type?.includes('video') ? (
                <video
                    src={item.filename}
                    controls
                    className="max-h-[32rem] w-full rounded-lg bg-black"
                />
            ) : (
                <img
                    src={item.filename}
                    alt={item.title}
                    className="max-h-[32rem] w-full rounded-lg object-contain"
                />
            )}

            {item.description && (
                <p className="rounded-lg bg-(--code-bg) px-4 py-3 text-(--text-h)">
                    {item.description}
                </p>
            )}

            <Likes item={item} />
        </div>
    );
};

export default Single;


