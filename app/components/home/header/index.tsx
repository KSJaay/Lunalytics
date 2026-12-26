import '../styles.scss';

// import dependencies
import { LuInfo } from 'react-icons/lu';
import { observer } from 'mobx-react-lite';
import { IoArrowBack } from 'react-icons/io5';
import { Trans, useTranslation } from 'react-i18next';

// import local files
import HomeMonitorHeaderMenu from './menu';
import useGlobalContext from '../../../context/global';
import useMemberContext from '../../../context/member';
import type { MonitorType } from '../../../../shared/types/monitor';
import { MemberPermissionBits } from '../../../../shared/permissions/bitFlags';

export const typeToTextKey: Record<MonitorType, string> = {
  docker: 'monitor.type.docker',
  dns: 'monitor.type.dns',
  gamedig: 'monitor.type.gameServer',
  http: 'monitor.type.httpAndHttps',
  json: 'monitor.type.json',
  ping: 'monitor.type.ping',
  push: 'monitor.type.push',
  tcp: 'monitor.type.tcp',
};

interface HomeMonitorHeaderProps {
  isInfoOpen?: boolean;
  setIsInfoOpen?: (isOpen: boolean) => void;
  rightChildren?: React.ReactNode;
  isMobile?: boolean;
}

const HeaderSubtitle = ({ type, url }: { type: MonitorType; url: string }) => {
  const { t } = useTranslation();

  if (!type || !url) return null;

  if (type === 'push') {
    return (
      <div className="navigation-header-subtitle">
        <Trans
          i18nKey="home.header.passivePushMonitor"
          components={{ highlight: <span /> }}
        />
      </div>
    );
  }

  return (
    <div className="navigation-header-subtitle">
      <span>{typeToTextKey[type] ? t(typeToTextKey[type]) : type} </span>
      {t('home.header.subtitle') + ' '}
      <a href={url} target="_blank" rel="noreferrer">
        {url}
      </a>
    </div>
  );
};

const HomeMonitorHeader = ({
  isInfoOpen,
  setIsInfoOpen,
  rightChildren,
  isMobile = false,
}: HomeMonitorHeaderProps) => {
  const { activeMonitor, setActiveMonitor } = useGlobalContext();

  const { member } = useMemberContext();

  const { t } = useTranslation();

  const isEditor = member?.role.hasPermission(
    MemberPermissionBits.MANAGE_MONITORS
  );

  if (!activeMonitor) {
    return (
      <div className="navigation-header-content">
        <div className="navigation-header-title">
          <div>{t('common.monitor')}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="navigation-header-content">
      {isMobile ? (
        <div
          className="navigation-header-back"
          onClick={() => setActiveMonitor('mobile-reset')}
        >
          <IoArrowBack size={24} />
        </div>
      ) : null}
      <div className="navigation-header-title" id="monitor-view-menu-header">
        <div id="monitor-view-menu-name">
          {t('common.monitor')} - {activeMonitor.name}
        </div>
        <HeaderSubtitle type={activeMonitor.type} url={activeMonitor.url} />
      </div>
      <div className="navigation-header-buttons">
        {isEditor ? <HomeMonitorHeaderMenu /> : null}
        {rightChildren ? (
          <div onClick={() => setIsInfoOpen?.(!isInfoOpen)}>
            <LuInfo size={20} />
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default observer(HomeMonitorHeader);
