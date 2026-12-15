import './styles.scss';

import { Avatar } from '@lunalytics/ui';
import useFetch from '../../../../hooks/useFetch';
import Loading from '../../../ui/loading';
import { MdEdit } from 'react-icons/md';
import { FaTrashCan } from 'react-icons/fa6';
import { FaUsers } from 'react-icons/fa';

const ManageWorkspaces = () => {
  const { data, isLoading } = useFetch({
    url: '/api/admin/workspaces',
  });

  if (isLoading) {
    return <Loading maxWidth={false} />;
  }

  return (
    <div className="admin-workspaces">
      {data?.workspaces.map((ws: any) => (
        <div
          key={ws.id}
          className="admin-item admin-workspace-item"
        >
          <Avatar
            name={ws.name}
            avatarUrl={ws.icon || '/logo.svg'}
            showName={false}
          />
          <div className="admin-item-details">
            {ws.name}
            <div className="admin-item-subtitle">
              {ws.ownerId}
            </div>
          </div>

          <div className="admin-workspace-members">
            {ws.memberCount}
            <FaUsers size={24} />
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
      ))}
    </div>
  );
};

export default ManageWorkspaces;
