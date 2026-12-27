// import stylesheets
import './style.scss';
import './row.scss';

// import dependencies
import classNames from 'classnames';
import { observer } from 'mobx-react-lite';
import { FaTrashCan, MdEdit } from '../../../../icons';

// import local files
import MemberDeleteModal from '../../../../modal/settings/workspace/delete';
import MemberPermissionsModal from '../../../../modal/settings/workspace/permissions';
import useModalContext from '../../../../../context/modal';
import { ContextWorkspaceMemberProps } from '../../../../../../shared/types/context/workspace';

const MemberRowActions = ({
  member = {} as ContextWorkspaceMemberProps,
  canManage = false,
}: {
  member?: ContextWorkspaceMemberProps;
  canManage: boolean;
}) => {
  const classes = classNames({
    'member-row-icon-disabled': !canManage,
  });

  const { openModal, closeModal } = useModalContext();

  return (
    <>
      <div
        className={`member-row-body-icon-edit ${classNames({ 'member-row-icon-disabled': !canManage })}`}
        onClick={() => {
          if (canManage) {
            openModal(
              <MemberPermissionsModal member={member} onClose={closeModal} />
            );
          }
        }}
      >
        <MdEdit className="member-row-action-icon" />
      </div>
      <div
        id={`decline-${member.displayName}`}
        className={`member-row-body-icon-trash ${classes}`}
        onClick={() => {
          if (canManage) {
            openModal(
              <MemberDeleteModal member={member} onClose={closeModal} />
            );
          }
        }}
      >
        <FaTrashCan className="member-row-action-icon" />
      </div>
    </>
  );
};

MemberRowActions.displayName = 'MemberRowActions';

export default observer(MemberRowActions);
