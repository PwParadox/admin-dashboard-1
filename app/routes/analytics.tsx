import { Chart } from "react-google-charts";
import { useQuery, QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { DashboardLayout } from "../components/DashboardLayout";
import type { Route } from "./+types/analytics";
import type Root from "../api/Root";

export function meta({ }: Route.MetaArgs) {
    return [
        { title: "Analytics - Admin Dashboard" },
        { name: "description", content: "Monthly Income Analytics" },
    ];
}

const queryClient = new QueryClient({});

export default function Analytics() {
    return (<DashboardLayout>
        <QueryClientProvider client={queryClient}>
            <BuildAnalytics />
        </QueryClientProvider>
    </DashboardLayout>);
}

function BuildAnalytics() {
    // Fetch data
    const { root, isError, isPending } = fetchOrders();
    if (isError) {
        return (<p>Error fetching data</p>);
    }
    else if (isPending) {
        return (<p>Loading...</p>);
    }

    // Process data
    const orders = (root as unknown as Root[]);
    const monthlyIncome: Record<string, { month: number, income: number }[]> = {};

    orders.forEach((order) => {
        const dateParts = order.order_date.split('/');
        if (dateParts.length === 3) {
            const month = parseInt(dateParts[1]);
            const year = dateParts[2];

            if (!monthlyIncome[year]) {
                monthlyIncome[year] = [];
                for (let i = 1; i <= 12; i++) {
                    monthlyIncome[year].push({ month: i, income: 0 });
                }
            }

            const monthData = monthlyIncome[year].find((m) => m.month === month);
            if (monthData) {
                monthData.income += order.price;
            }
        }
    });

    const options = {
        title: "Monthly Income",
        curveType: "function",
        legend: { position: "bottom" },
        hAxis: { title: 'Month' },
        vAxis: { title: 'Income ($)' },
        colors: ['#6366f1'],
        backgroundColor: 'transparent',
        pointSize: 5,
    };

    const data = {} as Record<string, any[]>;
    for (const year in monthlyIncome) {
        data[year] = [
            ["Month", "Income"],
            ...monthlyIncome[year].map((item) => [item.month, item.income]),
        ];
    }

    return (
        <div className="flex flex-col gap-4">
            {Object.keys(monthlyIncome).map((year) => (
                <div key={year}>
                    <h2>{year}</h2>
                    <div style={{ height: '500px', width: '100%' }}>
                        <Chart
                            chartType="LineChart"
                            width="100%"
                            height="100%"
                            data={data[year]}
                            options={options}
                        />
                    </div>
                </div>
            ))}
        </div>
    );
}

function fetchOrders() {
    const { data: root, isError, isPending } = useQuery({
        queryKey: ['orders'],
        queryFn: async () => {
            const response = await fetch("http://localhost:5173/orders");
            return (await response.json()) as Root[];
        },
    });
    return { root, isError, isPending };
}