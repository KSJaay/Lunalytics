import './components.scss';

// import type definitions
import type { TFunction } from 'i18next';
import type { NotificationInputInputType } from '../../../../../shared/types/constant/notifications';

// import node modules
import { Trans } from 'react-i18next';
import { Dropdown, Input, PasswordInput, Textarea } from '@lunalytics/ui';

// import local files
import SwitchWithText from '../../../ui/switch';

export const getNotificationComponent = (
  component: NotificationInputInputType,
  value: string | number | boolean | undefined,
  error: string | undefined,
  onChange: (
    value: string | number | boolean,
    key: string,
    isDataField: boolean
  ) => void,
  isEdit: boolean,
  t: TFunction
) => {
  const {
    type,
    isDataField,
    key,
    options,
    subtitle,
    title,
    placeholder,
    ...props
  } = component;

  const translatedPlaceholder = placeholder
    ? t(placeholder, { nsSeparator: false })
    : undefined;

  if (type === 'input' || type === 'number') {
    return (
      <Input
        key={key}
        {...props}
        id={key}
        error={error ? <Trans>{error}</Trans> : null}
        value={value}
        placeholder={translatedPlaceholder}
        type={type === 'number' ? 'number' : 'text'}
        title={<Trans>{title}</Trans>}
        subtitle={
          subtitle && !isEdit ? (
            <>
              <Trans>{subtitle.text}</Trans>
              {subtitle.link && (
                <a
                  className="notification-input-link"
                  href={subtitle.link}
                  target="_blank"
                  rel="noreferrer"
                >
                  {subtitle.link}
                </a>
              )}
            </>
          ) : null
        }
        onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
          onChange(event.target.value, key, isDataField ?? false);
        }}
      />
    );
  }

  if (type === 'password') {
    return (
      <PasswordInput
        key={key}
        {...props}
        id={key}
        value={value}
        placeholder={translatedPlaceholder}
        error={error ? <Trans>{error}</Trans> : null}
        title={<Trans>{title}</Trans>}
        subtitle={
          subtitle && !isEdit ? (
            <>
              <Trans>{subtitle.text}</Trans>
              {subtitle.link && (
                <a
                  className="notification-input-link"
                  href={subtitle.link}
                  target="_blank"
                  rel="noreferrer"
                >
                  {subtitle.link}
                </a>
              )}
            </>
          ) : null
        }
        onChange={(event: React.ChangeEvent<HTMLInputElement>) =>
          onChange(event.target.value, key, isDataField ?? false)
        }
      />
    );
  }

  if (type === 'switch') {
    return (
      <div className="notification-input-switch" id={key} key={key}>
        <SwitchWithText
          {...props}
          label={t(title)}
          shortDescription={
            subtitle ? (
              <>
                <Trans>{subtitle.text}</Trans>
                {subtitle.link && (
                  <a
                    className="notification-input-link"
                    href={subtitle.link}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {subtitle.link}
                  </a>
                )}
              </>
            ) : null
          }
          checked={value === true}
          onChange={(event: React.ChangeEvent<HTMLInputElement>) =>
            onChange(event.target.checked, key, isDataField ?? false)
          }
        />
      </div>
    );
  }

  if (type === 'dropdown') {
    return (
      <div className="luna-input-wrapper" id={key} key={key}>
        <label className="luna-input-title">{t(title)}</label>
        <Dropdown
          fullWidth
          items={options?.map((item) => {
            return {
              id: item.id,
              text: item.id,
              type: 'item',
              onClick: () => onChange(item.id, key, isDataField ?? false),
            };
          })}
        >
          <div className="notification-input-dropdown-value">
            {value || props.defaultValue}
          </div>
        </Dropdown>
      </div>
    );
  }

  if (type === 'textarea') {
    return (
      <Textarea
        key={key}
        {...props}
        id={key}
        label={t(title)}
        error={error ? <Trans>{error}</Trans> : null}
        value={value}
        placeholder='{"Content-Type": "application/json"}'
        onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => {
          onChange(e.target.value, key, isDataField ?? false);
        }}
        shortDescription={
          subtitle ? (
            <>
              <Trans>{subtitle.text}</Trans>
              {subtitle.link && (
                <a
                  className="notification-input-link"
                  href={subtitle.link}
                  target="_blank"
                  rel="noreferrer"
                >
                  {subtitle.link}
                </a>
              )}
            </>
          ) : null
        }
      >
        {value}
      </Textarea>
    );
  }

  return null;
};
