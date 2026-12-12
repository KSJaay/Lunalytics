import './styles.scss';

import { Avatar } from '@lunalytics/ui';
import useFetch from '../../../../hooks/useFetch';
import Loading from '../../../ui/loading';
import { MdEdit } from 'react-icons/md';
import { FaTrashCan } from 'react-icons/fa6';
// import { FaUsers } from 'react-icons/fa';

const isImageUrl = (url: string) => {
  if (typeof url !== 'string') {
    return false;
  }
  return url.match(/^https?:\/\//gim) !== null;
};

const ManageUsers = () => {
  const { data, isLoading } = useFetch({
    url: '/api/admin/users',
  });

  if (isLoading || !data) {
    return <Loading maxWidth={false} />;
  }

  const sortedMembers = data?.users
    ?.sort((a, b) => a?.permission - b?.permission)
    .sort((a, b) => +b?.isVerified - +a?.isVerified);

  return (
    <div className="admin-users">
      {sortedMembers.map((user: any) => {
        const avatarUrl = isImageUrl(user.avatar)
          ? user.avatar
          : !user.avatar
            ? '/logo.svg'
            : `/icons/${user.avatar}.png`;

        return (
          <div
            key={user.id}
            className="admin-item admin-user-item"
          >
            <Avatar
              name={user.displayName}
              avatarUrl={avatarUrl}
              showName={false}
            />
            <div className="admin-item-details">
              {user.displayName || 'Unknown'}
              <div className="admin-item-subtitle">
                {user.email}
              </div>
            </div>

            <div className="admin-item-actions">
              <div className="admin-item-action">
                <MdEdit size={20} />
              </div>
              <div className="admin-item-action">
                <FaTrashCan size={20} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ManageUsers;
