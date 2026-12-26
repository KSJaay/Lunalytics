import './styles.scss';

// import dependencies
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import dayjs from 'dayjs';
import { useTranslation } from 'react-i18next';

// import local files
import { defaultHeartbeats } from '../../../../../../../constant/status';

const StatusLayoutAreaChart = ({ heartbeats = defaultHeartbeats }) => {
  const { t } = useTranslation();
  const gridColor = 'rgba(255,255,255,0.1)';

  return (
    <ResponsiveContainer className="status-layout-chart status-layout-chart-area">
      <AreaChart data={heartbeats}>
        <XAxis
          type="category"
          dataKey="time"
          tick={{ fontSize: 12 }}
          tickFormatter={(value) => {
            return dayjs(value).format('HH:mm');
          }}
          minTickGap={heartbeats?.length < 10 ? 5 : 30}
          interval="preserveStartEnd"
        />
        <YAxis
          label={{
            value: t('status.configure.shared.responseTimeAxis'),
            angle: -90,
            position: 'insideLeft',
            className: 'status-layout-chart-axis-label',
          }}
        />
        <CartesianGrid vertical={false} stroke={gridColor} />
        <Tooltip
          formatter={(value) =>
            t('status.configure.shared.latencyMs', { latency: value })
          }
          labelFormatter={(value) => {
            if (typeof value !== 'string' && typeof value !== 'number') {
              return value;
            }
            return dayjs(value).format(`DM/MM/YYYY - HH:mm:ss`);
          }}
          separator=": "
        />
        <Area
          type="monotone"
          dataKey="Latency"
          stroke="var(--primary-400)"
          fill="var(--primary-500)"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
};

StatusLayoutAreaChart.displayName = 'StatusLayoutAreaChart';

export default StatusLayoutAreaChart;
