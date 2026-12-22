// import dependencies
import { Grid, type CellComponentProps } from 'react-window';

const limit = 5;

type GridProps = {
  customIcons: { u: string; n: string; id: string; f?: string }[];
  icons: { u: string; n: string; id: string; f?: string }[];
  handleInput: (key: string, value: any) => void;
};

type IconCellProps = {
  allIcons: (GridProps['icons'][number] & { type: string })[];
  handleInput: GridProps['handleInput'];
};

const GridItem = ({
  ariaAttributes,
  allIcons,
  columnIndex,
  rowIndex,
  style,
  handleInput,
}: CellComponentProps<IconCellProps>) => {
  const item = allIcons[rowIndex * limit + columnIndex];

  if (item?.type === 'custom') {
    return (
      <div
        {...ariaAttributes}
        className="monitor-select-icon"
        style={style}
        key={item.id}
        onClick={() =>
          handleInput('icon', {
            id: item.id,
            name: item.n,
            url: item.u,
          })
        }
      >
        <img
          src={item.u}
          alt={item.n}
          className="monitor-select-icon monitor-icon-select-image"
        />
        <div className="monitor-icon-select-name">{item.n}</div>
      </div>
    );
  }

  if (item?.type === 'selfh.st') {
    return (
      <div
        {...ariaAttributes}
        className="monitor-select-icon"
        style={style}
        key={item.u}
        onClick={() =>
          handleInput('icon', {
            id: item.u,
            name: item.n,
            url: `https://cdn.jsdelivr.net/gh/selfhst/icons/${item.f}/${item.u}.${item.f}`,
          })
        }
      >
        <img
          src={`https://cdn.jsdelivr.net/gh/selfhst/icons/${item.f}/${item.u}.${item.f}`}
          alt={item.n}
          className="monitor-select-icon monitor-icon-select-image"
        />
        <div className="monitor-icon-select-name">{item.n}</div>
      </div>
    );
  }

  return null;
};

const MonitorIconGrid = ({ customIcons, icons, handleInput }: GridProps) => {
  if (!icons) return null;

  const allIcons = [
    ...customIcons.map((icon) => ({ ...icon, type: 'custom' })),
    ...icons.map((icon) => ({ ...icon, type: 'selfh.st' })),
  ];

  return (
    <Grid
      cellComponent={GridItem}
      cellProps={{ allIcons, handleInput }}
      columnCount={limit}
      columnWidth={100}
      rowCount={Math.ceil(allIcons.length / limit)}
      rowHeight={100}
      className="monitor-icon-select-grid"
      style={{ overflowX: 'hidden' }}
    />
  );
};

MonitorIconGrid.displayName = 'MonitorIconGrid';

export default MonitorIconGrid;
