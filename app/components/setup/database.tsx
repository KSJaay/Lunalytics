import './style.scss';

// import dependencies
import { Input } from '@lunalytics/ui';
import { useTranslation } from 'react-i18next';

// import local files
import Dropdown from '../ui/dropdown';
import useDropdown from '../../hooks/useDropdown';
import useSetupFormContext from '../../hooks/useSetup';
import setupValidators from '../../../shared/validators/setup';

type DatabaseType = 'better-sqlite3' | 'pg';

const databaseTypes: Record<
  DatabaseType,
  { title: string; img: string; value: DatabaseType }
> = {
  'better-sqlite3': { title: 'SQLite', img: 'sqlite', value: 'better-sqlite3' },
  pg: { title: 'PostgreSQL', img: 'postgresql', value: 'pg' },
};

const isDatabaseType = (value: string): value is DatabaseType =>
  value in databaseTypes;

const pgInputs: {
  id: keyof typeof setupValidators;
  title: string;
  type: string;
  placeholder: string;
}[] = [
  {
    id: 'postgresHost',
    title: 'setup.database.postgresHost',
    type: 'text',
    placeholder: 'localhost',
  },
  {
    id: 'postgresPort',
    title: 'setup.database.postgresPort',
    type: 'text',
    placeholder: '5432',
  },
  {
    id: 'postgresUser',
    title: 'setup.database.postgresUser',
    type: 'text',
    placeholder: 'postgres',
  },
  {
    id: 'postgresPassword',
    title: 'setup.database.postgresPassword',
    type: 'password',
    placeholder: 'Strong-Password',
  },
];

interface DropdownItemProps {
  id?: string;
  title: string;
  img: string;
  value: string;
  handleInput: (value: string) => void;
  inputs: Record<string, any>;
}

const DropdownItem = ({
  id,
  title,
  img,
  value,
  handleInput,
  inputs,
}: DropdownItemProps) => {
  return (
    <Dropdown.Item
      id={id}
      showDot
      dotColor="primary"
      onClick={() => handleInput(value)}
      isSelected={inputs['databaseType'] === value}
    >
      <img
        src={`/logo/${img}.svg`}
        alt={title}
        className="auth-setup-database-icon"
      />
      <div>{title}</div>
    </Dropdown.Item>
  );
};

DropdownItem.displayName = 'DropdownItem';

const SetupDatabaseForm = () => {
  const { t } = useTranslation();
  const { handleInput, inputs, errors, setErrors } = useSetupFormContext();
  const { dropdownIsOpen, toggleDropdown } = useDropdown(false, 'SQLite');
  const selectedDatabase = isDatabaseType(inputs.databaseType)
    ? databaseTypes[inputs.databaseType]
    : undefined;

  const changeDatabaseType = (value: string) => {
    handleInput({ target: { id: 'databaseType', value } });
    toggleDropdown();
  };

  return (
    <>
      <label className="input-label">{t('setup.database.label')}</label>
      <Dropdown.Container
        position="center"
        isOpen={dropdownIsOpen}
        toggleDropdown={toggleDropdown}
        id="setup-database-status"
      >
        <Dropdown.Trigger
          id="setup-database-type-dropdown-trigger"
          isOpen={dropdownIsOpen}
          toggleDropdown={toggleDropdown}
          asInput
        >
          {!inputs['databaseType'] ? t('setup.database.select') : null}
          {selectedDatabase ? (
            <div className="auth-setup-database-selected">
              <img
                src={`/logo/${selectedDatabase.img}.svg`}
                alt={selectedDatabase.title}
                className="auth-setup-database-icon"
              />
              <div>{selectedDatabase.title}</div>
            </div>
          ) : null}
        </Dropdown.Trigger>

        <Dropdown.List isOpen={dropdownIsOpen} fullWidth>
          {Object.values(databaseTypes).map((type) => (
            <DropdownItem
              id={`setup-database-${type.img}-item`}
              key={type.value}
              title={type.title}
              img={type.img}
              value={type.value}
              handleInput={changeDatabaseType}
              inputs={inputs}
            />
          ))}
        </Dropdown.List>
      </Dropdown.Container>
      <Input
        type="text"
        id="databaseName"
        title={t('setup.database.name')}
        error={errors['databaseName'] && t(errors['databaseName'])}
        value={inputs['databaseName'] || ''}
        onChange={handleInput}
        onBlur={(e: React.ChangeEvent<HTMLInputElement>) => {
          const nameValidator = setupValidators['databaseName'];
          if (nameValidator) {
            nameValidator(e.target.value, setErrors);
          }
        }}
        placeholder="Lunalytics"
      />

      {inputs['databaseType'] === 'pg'
        ? pgInputs.map((input) => {
            const validator = setupValidators[input.id];

            return (
              <Input
                key={input.id}
                {...input}
                title={t(input.title)}
                error={errors[input.id] && t(errors[input.id])}
                onChange={handleInput}
                value={inputs[input.id] || ''}
                onBlur={(e: React.ChangeEvent<HTMLInputElement>) =>
                  validator(e.target.value, setErrors)
                }
              />
            );
          })
        : null}
    </>
  );
};

SetupDatabaseForm.displayName = 'SetupDatabaseForm';

export default SetupDatabaseForm;
