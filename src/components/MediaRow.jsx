import PropTypes from 'prop-types';
import { Link } from 'react-router';
import { useUserContext } from '../hooks/contextHooks';

const MediaRow = (props) => {
    const { item } = props;
    const { user } = useUserContext();

    const canModifyOrDelete =
        user && (user.user_id === item.user_id || user.level_name === 'Admin');

    const buttonClasses =
        'inline-block cursor-pointer rounded-md bg-(--accent-bg) px-3 py-1.5 text-sm font-medium text-(--text-h) no-underline transition hover:bg-(--accent-border)';

    return (
        <tr className="border-b border-(--border)">
            <td className="p-2">
                <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="h-24 w-24 rounded object-cover"
                />
            </td>
            <td className="p-2">{item.title}</td>
            <td className="p-2">{item.description}</td>
            <td className="p-2">{item.username}</td>
            <td className="p-2">{new Date(item.created_at).toLocaleString('fi-FI')}</td>
            <td className="p-2">{item.filesize}</td>
            <td className="p-2">{item.media_type}</td>
            <td className="p-2">
                <div className="flex flex-wrap items-center gap-2">
                    <Link to="/single" state={item} className={buttonClasses}>
                        Show
                    </Link>
                    {canModifyOrDelete && (
                        <>
                            <button
                                type="button"
                                className={buttonClasses}
                                onClick={() => console.log('modify', item)}
                            >
                                Modify
                            </button>
                            <button
                                type="button"
                                className={buttonClasses}
                                onClick={() => console.log('delete', item)}
                            >
                                Delete
                            </button>
                        </>
                    )}
                </div>
            </td>
        </tr>
    );
};

MediaRow.propTypes = {
    item: PropTypes.object.isRequired,
};

export default MediaRow;
