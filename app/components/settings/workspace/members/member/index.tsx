import './style.scss';

// import type definitions
import { ContextWorkspaceMemberProps } from '../../../../../../shared/types/context/workspace';

// import dependencies
import { useTranslation } from 'react-i18next';

// import local files
import MemberTableRow from './row';

const MembersTable = ({
  members = [],
}: {
  members: ContextWorkspaceMemberProps[];
}) => {
  const { t } = useTranslation();

  const membersList = members.map((member, index) => (
    <MemberTableRow key={index} member={member} />
  ));

  return (
    <div className="members-table">
      <div className="members-table-header">
        <div className="members-table-header-item">{t('common.name')}</div>
        <div className="members-table-header-item joined">
          {t('settings.manage.joined')}
        </div>
        <div className="members-table-header-item">
          {t('common.permission')}
        </div>
        <div className="members-table-header-item"></div>
      </div>

      {membersList}
    </div>
  );
};

MembersTable.displayName = 'MembersTable';

export default MembersTable;
