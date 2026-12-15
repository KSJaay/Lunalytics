// import stylesheets
import './style.scss';
import './row.scss';

// import type definitions
import type { ContextTeamProps } from '../../../../../../../../shared/types/context/team';
import type { ConstantPermissionsProp } from '../../../../../../../../shared/types/constant';

// import dependencies
import classNames from 'classnames';
import { observer } from 'mobx-react-lite';
import {
  FaTrashCan,
  MdEdit,
  FaCheck,
  IoMdClose,
} from '../../../../../../icons';

// import local files
import MemberDeleteModal from '../../../../../../modal/settings/manage/delete';
import MemberApproveModal from '../../../../../../modal/settings/manage/approve';
import MemberDeclineModal from '../../../../../../modal/settings/manage/decline';
import MemberPermissionsModal from '../../../../../../modal/settings/manage/permissions';
import useModalContext from '../../../../../../../context/modal';

const ManageUsers = ({
  member = {} as ContextTeamProps,
  canManage = false,
  canEditPermissions = canManage,
  permissions,
  canAssignAdministrator,
  applicationUser = false,
  onChange,
}: {
  member?: ContextTeamProps;
  canManage: boolean;
  canEditPermissions?: boolean;
  permissions?: ConstantPermissionsProp[];
  canAssignAdministrator?: boolean;
  applicationUser?: boolean;
  onChange?: (
    change: 'removed' | 'approved' | 'permissions',
    permission?: number
  ) => void;
}) => {
  const classes = classNames({
    'member-row-icon-disabled': !canManage,
  });

  const { openModal, closeModal } = useModalContext();

  if (!member.isVerified && canManage) {
    return (
      <>
        <div
          className={`member-row-body-icon-close ${classes}`}
          id={`decline-${member.displayName}`}
          onClick={() => {
            if (canManage) {
              openModal(
                <MemberDeclineModal
                  member={member}
                  onClose={closeModal}
                  onSuccess={onChange ? () => onChange('removed') : undefined}
                />
              );
            }
          }}
        >
          <IoMdClose className="member-row-action-icon" />
        </div>
        <div
          className={`member-row-body-icon-check ${classes}`}
          id={`accept-${member.displayName}`}
          onClick={() => {
            if (canManage) {
              openModal(
                <MemberApproveModal
                  member={member}
                  onClose={closeModal}
                  applicationUser={applicationUser}
                  onSuccess={onChange ? () => onChange('approved') : undefined}
                />
              );
            }
          }}
        >
          <FaCheck className="member-row-action-icon" />
        </div>
      </>
    );
  }

  return (
    <>
      <div
        className={`member-row-body-icon-edit ${classNames({ 'member-row-icon-disabled': !canEditPermissions })}`}
        onClick={() => {
          if (canEditPermissions) {
            openModal(
              <MemberPermissionsModal
                member={member}
                onClose={closeModal}
                permissions={permissions}
                canAssignAdministrator={canAssignAdministrator}
                exclusiveAdministrator={applicationUser}
                onSuccess={
                  onChange
                    ? (permission) => onChange('permissions', permission)
                    : undefined
                }
              />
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
              <MemberDeleteModal
                member={member}
                onClose={closeModal}
                applicationUser={applicationUser}
                onSuccess={onChange ? () => onChange('removed') : undefined}
              />
            );
          }
        }}
      >
        <FaTrashCan className="member-row-action-icon" />
      </div>
    </>
  );
};

ManageUsers.displayName = 'ManageUsers';

export default observer(ManageUsers);
