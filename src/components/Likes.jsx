import { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { useLike } from '../hooks/apiHooks';
import { useUserContext } from '../hooks/contextHooks';

const Likes = ({ item }) => {
    const [likeCount, setLikeCount] = useState(0);
    const [userLike, setUserLike] = useState(null);
    const { postLike, deleteLike, getLikeCountByMediaId, getLikeByUser } = useLike();
    const { user } = useUserContext();

    const token = localStorage.getItem('token');
    const mediaId = item.media_id ?? item.id;

    const fetchLikes = async () => {
        if (!mediaId) return;
        try {
            const countData = await getLikeCountByMediaId(mediaId);
            setLikeCount(typeof countData === 'number' ? countData : countData.count ?? 0);

            if (user && token) {
                const existingLike = await getLikeByUser(mediaId, token);
                setUserLike(existingLike);
            } else {
                setUserLike(null);
            }
        } catch (err) {
            console.error('Error fetching likes:', err.message);
        }
    };

    useEffect(() => {
        fetchLikes();
    }, [mediaId, user]);

    const handleLike = async () => {
        if (!user || !token) return;

        try {
            if (userLike) {
                const likeId = userLike.like_id ?? userLike.id;
                await deleteLike(likeId, token);
            } else {
                await postLike(mediaId, token);
            }
            await fetchLikes();
        } catch (err) {
            console.error('Error toggling like:', err.message);
        }
    };

    return (
        <div className="my-4 flex items-center gap-3">
            {user && (
                <button
                    type="button"
                    onClick={handleLike}
                    className={`cursor-pointer rounded-md px-3.5 py-1.5 text-sm font-medium text-(--text-h) transition ${
                        userLike
                            ? 'bg-(--accent-border)'
                            : 'bg-(--accent-bg) hover:bg-(--accent-border)'
                    }`}
                >
                    {userLike ? 'Unlike' : 'Like'}
                </button>
            )}
            <span className="text-sm font-medium text-(--text)">
                Likes: <strong className="text-(--text-h)">{likeCount}</strong>
            </span>
        </div>
    );
};

Likes.propTypes = {
    item: PropTypes.object.isRequired,
};

export default Likes;

