import {
  RadialBar,
  RadialBarChart,
  ResponsiveContainer,
  Legend,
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
    name: "High Risk",
    uv: 31.47,
    pv: 2400,
    fill: "#ef4444",
  },
  {
    name: "Medium Risk",
    uv: 26.69,
    pv: 4567,
    fill: "#f97316",
  },
  {
    name: "Low Risk",
    uv: 15.69,
    pv: 1398,
    fill: "#22c55e",
  },
  {
    name: "Unassessed",
    uv: 8.22,
    pv: 9800,
    fill: "#94a3b8",
  },
];

export function VendorRadialChart() {
  return (
    <Card className="col-span-3">
      <CardHeader>
        <CardTitle>Risk Distribution</CardTitle>
        <CardDescription>Current vendor risk distribution.</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={350}>
          <RadialBarChart
            cx="50%"
            cy="50%"
            innerRadius="10%"
            outerRadius="80%"
            barSize={10}
            data={data}
          >
            <RadialBar
              label={{ position: "insideStart", fill: "#fff" }}
              background
              dataKey="uv"
            />
            <Legend
              iconSize={10}
              layout="vertical"
              verticalAlign="middle"
              wrapperStyle={{
                top: "50%",
                right: 0,
                transform: "translate(0, -50%)",
                lineHeight: "24px",
              }}
            />
          </RadialBarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
