import { IoMdClose } from 'react-icons/io';
import { useTranslation } from 'react-i18next';

const Title = ({ text }: { text: string }) => {
  return (
    <div className="menu-side-title">
      {text}
    </div>
  );
};

const Item = ({
  item,
  activeItemId,
  onClick,
  id,
}: {
  item: { title: string; id: string; icon?: React.ReactNode };
  activeItemId?: string;
  onClick: () => void;
  id?: string;
}) => {
  return (
    <div
      className={`menu-side-item${item.id === activeItemId ? ' active' : ''}`}
      onClick={onClick}
      id={id}
    >
      {item?.icon}
      {item.title}
    </div>
  );
};

const MenuSidePanel = ({
  items,
  activeItemId,
  onItemClick,
  isMobile,
  activeItemTitle,
  closeSettings,
}: {
  items: Array<{
    title: string;
    items: Array<{ title: string; id: string; icon?: React.ReactNode }>;
  }>;
  activeItemId?: string;
  onItemClick: (id: string) => void;
  isMobile?: boolean;
  activeItemTitle?: string;
  closeSettings?: () => void;
}) => {
  const { t } = useTranslation();

  return (
    <div className="menu-side-panel">
      {isMobile ? (
        <div className="menu-side-header">
          {activeItemTitle || t('ui.menu.settings')}
          <div onClick={closeSettings} className="menu-side-header-button">
            <IoMdClose size={20} />
          </div>
        </div>
      ) : null}

      {items.map((section, index) => (
        <div key={index}>
          <Title text={section.title} />
          <div className="menu-side-items">
            {section.items.map((item, itemIndex) => (
              <Item
                key={itemIndex}
                item={item}
                activeItemId={activeItemId}
                onClick={() => onItemClick(item.id)}
                id={item.id}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default MenuSidePanel;
