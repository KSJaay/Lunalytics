import './spacer.scss';

const Spacer = ({ size = 0 }: { size: number }) => (
  <div className="spacer" style={{ height: `${size}px` }}>
    Hidden text
  </div>
);

export default Spacer;
