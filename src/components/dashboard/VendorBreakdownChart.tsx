import {
  Bar,
  BarChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const data = [
  {
    name: "Jan",
    total: 12,
  },
  {
    name: "Feb",
    total: 15,
  },
  {
    name: "Mar",
    total: 18,
  },
  {
    name: "Apr",
    total: 24,
  },
  {
    name: "May",
    total: 28,
  },
  {
    name: "Jun",
    total: 32,
  },
  {
    name: "Jul",
    total: 35,
  },
  {
    name: "Aug",
    total: 42,
  },
  {
    name: "Sep",
    total: 48,
  },
  {
    name: "Oct",
    total: 52,
  },
  {
    name: "Nov",
    total: 58,
  },
  {
    name: "Dec",
    total: 65,
  },
];

export function VendorBreakdownChart() {
  return (
    <Card className="col-span-4">
      <CardHeader>
        <CardTitle>Vendor Onboarding</CardTitle>
        <CardDescription>
          Monthly vendor onboarding statistics for the current year.
        </CardDescription>
      </CardHeader>
      <CardContent className="pl-2">
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={data}>
            <XAxis
              dataKey="name"
              stroke="#888888"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              stroke="#888888"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => `${value}`}
            />
            <Tooltip
              cursor={{ fill: "transparent" }}
              contentStyle={{
                borderRadius: "8px",
                border: "none",
                boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
              }}
            />
            <Bar
              dataKey="total"
              fill="currentColor"
              radius={[4, 4, 0, 0]}
              className="fill-primary"
            />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
