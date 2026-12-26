import { useMemo } from 'react';
import { toast } from 'react-toastify';
import { observer } from 'mobx-react-lite';
import { useTranslation } from 'react-i18next';

// import local files
import Dropdown from '../../ui/dropdown';
import useDropdown from '../../../hooks/useDropdown';
import { createPostRequest } from '../../../services/axios';
import useIncidentContext from '../../../context/incidents';

const impactTypes = [
  { id: 'Outage', text: 'incident.affect.outage', color: 'var(--red-700)' },
  {
    id: 'Incident',
    text: 'incident.affect.incident',
    color: 'var(--yellow-700)',
  },
  // { id: 'Maintenance', text: 'incident.affect.maintenance', color: 'var(--blue-700)' },
  {
    id: 'Operational',
    text: 'incident.affect.operational',
    color: 'var(--green-700)',
  },
];

const IncidentContentImpact = () => {
  const { dropdownIsOpen, toggleDropdown } = useDropdown();
  const { t } = useTranslation();

  const { addIncident, activeIncident: incident } = useIncidentContext();

  const updateIncidentImpact = async (id: string) => {
    try {
      toggleDropdown();
      const typeExists = impactTypes.find((type) => type.id === id);

      if (!typeExists) {
        return toast.error(t('incident.toast.invalidType'));
      }

      const response = await createPostRequest('/api/incident/update', {
        incident: { ...incident, affect: id },
      });

      addIncident(response.data);
      toast.success(t('incident.toast.titleUpdated'));
    } catch (error) {
      console.log(error);
      toast.error(t('common.error.somethingWentWrong'));
    }
  };

  const selectedImpact = useMemo(() => {
    return impactTypes.find((type) => type.id === incident?.affect);
  }, [incident?.affect]);

  return (
    <>
      <label className="input-label">{t('incident.impact')}</label>
      <Dropdown.Container
        isOpen={dropdownIsOpen}
        toggleDropdown={toggleDropdown}
      >
        <Dropdown.Trigger
          id="incident-content-impact-dropdown-trigger"
          asInput
          isOpen={dropdownIsOpen}
          toggleDropdown={toggleDropdown}
        >
          <div style={{ color: selectedImpact?.color }}>
            {selectedImpact ? t(selectedImpact.text) : null}
          </div>
        </Dropdown.Trigger>
        <Dropdown.List isOpen={dropdownIsOpen} fullWidth>
          {impactTypes.map((type) => (
            <Dropdown.Item
              id={`incident-content-impact-${type.id.toLowerCase()}-item`}
              key={type.id}
              style={{ color: type.color }}
              onClick={() => updateIncidentImpact(type.id)}
            >
              {t(type.text)}
            </Dropdown.Item>
          ))}
        </Dropdown.List>
      </Dropdown.Container>
    </>
  );
};

IncidentContentImpact.displayName = 'IncidentContentImpact';

export default observer(IncidentContentImpact);
