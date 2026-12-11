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

// import local files
import { defaultHeartbeats } from '../../../../../../../constant/status';
import useLocalStorageContext from '../../../../../../../hooks/useLocalstorage';

interface MetricHeartbeat {
  date?: string;
  time?: number;
  latency: number;
}

const StatusLayoutLineChart = ({
  heartbeats = defaultHeartbeats,
}: {
  heartbeats?: MetricHeartbeat[];
}) => {
  const { theme } = useLocalStorageContext();
  const gridColor =
    theme === 'light' ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.1)';

  const data = heartbeats
    .map(({ latency, date, time }) => {
      return { latency, time: date || time || 0 };
    })
    .reverse();

  return (
    <ResponsiveContainer style={{ marginLeft: '16px' }}>
      <AreaChart data={data}>
        <XAxis
          type="category"
          dataKey="time"
          style={{ fill: 'var(--accent-200)' }}
          tick={{ fontSize: 12 }}
          tickFormatter={(value) => {
            return dayjs(value).format('HH:mm');
          }}
          minTickGap={heartbeats?.length < 10 ? 5 : 30}
          interval="preserveStartEnd"
        />
        <YAxis
          style={{ fill: 'var(--accent-200)' }}
          orientation="right"
          axisLine={false}
          tickLine={false}
          tick={{ fontSize: 12 }}
        />
        <CartesianGrid vertical={false} stroke={gridColor} />
        <Tooltip
          formatter={(value) => `${value} ms`}
          labelFormatter={(value) => {
            if (typeof value !== 'string' && typeof value !== 'number') {
              return value;
            }
            return dayjs(value).format(`DD/MM/YYYY - HH:mm:ss`);
          }}
          separator=": "
          contentStyle={{
            backgroundColor: 'var(--accent-900)',
            border: '1px solid var(--accent-700)',
            padding: '10px',
            borderRadius: '5px',
            fontSize: '0.8rem',
            color: 'var(--font-color)',
          }}
        />
        <Area
          type="monotone"
          dataKey="latency"
          stroke="var(--status-highlight-color)"
          fill="transparent"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
};

StatusLayoutLineChart.displayName = 'StatusLayoutLineChart';

export default StatusLayoutLineChart;
