import { useEffect, useState } from 'react';

const MEDIA_API = import.meta.env.VITE_MEDIA_API;
const AUTH_API = import.meta.env.VITE_AUTH_API || MEDIA_API;
const UPLOAD_SERVER = import.meta.env.VITE_UPLOAD_SERVER;

const useMedia = () => {
    const [mediaArray, setMediaArray] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const getMedia = async () => {
            try {
                setLoading(true);
                const response = await fetch(`${MEDIA_API}/media`);
                if (!response.ok) {
                    throw new Error(`HTTP error! Status: ${response.status}`);
                }
                const data = await response.json();
                setMediaArray(Array.isArray(data) ? data : data.media || []);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        getMedia();
    }, []);

    const postMedia = async (fileData, inputs, token) => {
        const mediaPayload = {
            title: inputs.title,
            description: inputs.description,
            filename: fileData.filename || fileData.data?.filename,
            filesize: fileData.filesize || fileData.data?.filesize || fileData.size,
            media_type:
                fileData.media_type || fileData.data?.media_type || fileData.mimetype,
        };

        const response = await fetch(`${MEDIA_API}/media`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify(mediaPayload),
        });

        const data = await response.json();
        if (!response.ok) {
            throw new Error(data.message || 'Failed to create media item');
        }
        return data;
    };

    const modifyMedia = async (id, inputs, token) => {
        const response = await fetch(`${MEDIA_API}/media/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
                title: inputs.title,
                description: inputs.description,
            }),
        });

        const data = await response.json();
        if (!response.ok) {
            throw new Error(data.message || 'Failed to modify media item');
        }
        return data;
    };

    const deleteMedia = async (id, token) => {
        const response = await fetch(`${MEDIA_API}/media/${id}`, {
            method: 'DELETE',
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        const data = await response.json();
        if (!response.ok) {
            throw new Error(data.message || 'Failed to delete media item');
        }
        return data;
    };

    return { mediaArray, loading, error, postMedia, modifyMedia, deleteMedia };
};

const useFile = () => {
    const postFile = async (file, token) => {
        const formData = new FormData();
        formData.append('file', file);

        const response = await fetch(`${UPLOAD_SERVER}/upload`, {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${token}`,
            },
            body: formData,
        });

        const data = await response.json();
        if (!response.ok) {
            throw new Error(data.message || 'File upload failed');
        }
        return data;
    };

    return { postFile };
};

const useAuthentication = () => {
    const postLogin = async (credentials) => {
        const response = await fetch(`${AUTH_API}/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(credentials),
        });

        const data = await response.json();
        if (!response.ok) {
            throw new Error(data.message || 'Login failed');
        }
        return data;
    };

    return { postLogin };
};

const useUser = () => {
    const postUser = async (userData) => {
        const response = await fetch(`${AUTH_API}/users`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(userData),
        });

        const data = await response.json();
        if (!response.ok) {
            throw new Error(data.message || 'Registration failed');
        }
        return data;
    };

    const getUserByToken = async (token) => {
        const response = await fetch(`${AUTH_API}/users/token`, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        const data = await response.json();
        if (!response.ok) {
            throw new Error(data.message || 'Failed to get user from token');
        }
        return data;
    };

    return { postUser, getUserByToken };
};

const useLike = () => {
    const postLike = async (media_id, token) => {
        const response = await fetch(`${MEDIA_API}/likes`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({ media_id }),
        });

        const data = await response.json();
        if (!response.ok) {
            throw new Error(data.message || 'Failed to add like');
        }
        return data;
    };

    const deleteLike = async (like_id, token) => {
        const response = await fetch(`${MEDIA_API}/likes/${like_id}`, {
            method: 'DELETE',
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        const data = await response.json();
        if (!response.ok) {
            throw new Error(data.message || 'Failed to remove like');
        }
        return data;
    };

    const getLikeCountByMediaId = async (media_id) => {
        const response = await fetch(`${MEDIA_API}/likes/count/${media_id}`);
        const data = await response.json();
        if (!response.ok) {
            throw new Error(data.message || 'Failed to fetch like count');
        }
        return data.count ?? data;
    };

    const getLikeByUser = async (media_id, token) => {
        const response = await fetch(`${MEDIA_API}/likes/bymedia/user/${media_id}`, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        if (response.status === 404) {
            return null;
        }

        const data = await response.json();
        if (!response.ok) {
            throw new Error(data.message || 'Failed to fetch user like');
        }
        return data;
    };

    return { postLike, deleteLike, getLikeCountByMediaId, getLikeByUser };
};

export { useMedia, useFile, useAuthentication, useUser, useLike };

