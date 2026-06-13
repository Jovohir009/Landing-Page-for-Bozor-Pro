import React from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import {
  TrendingUpIcon,
  UsersIcon,
  PackageIcon,
  DollarSignIcon,
} from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { translations, t } from "../../lib/translations";

// Sample Data Structure (We strip the hardcoded strings and just map the values)
const rawRevenueData = [
  { revenue: 4000 },
  { revenue: 3000 },
  { revenue: 5000 },
  { revenue: 4500 },
  { revenue: 6000 },
  { revenue: 5500 },
  { revenue: 7000 },
  { revenue: 8500 },
  { revenue: 7500 },
  { revenue: 9000 },
  { revenue: 11000 },
  { revenue: 13500 },
];

const rawOrdersData = [
  { orders: 120 },
  { orders: 98 },
  { orders: 150 },
  { orders: 140 },
  { orders: 180 },
  { orders: 170 },
  { orders: 210 },
  { orders: 250 },
  { orders: 230 },
  { orders: 280 },
  { orders: 340 },
  { orders: 410 },
];

const rawCustomerData = [
  { new: 80, returning: 40 },
  { new: 60, returning: 38 },
  { new: 90, returning: 60 },
  { new: 80, returning: 60 },
  { new: 100, returning: 80 },
  { new: 90, returning: 80 },
  { new: 120, returning: 90 },
  { new: 140, returning: 110 },
  { new: 120, returning: 110 },
  { new: 150, returning: 130 },
  { new: 180, returning: 160 },
  { new: 200, returning: 210 },
];

const rawProductData = [
  { value: 400 },
  { value: 300 },
  { value: 300 },
  { value: 200 },
];

// Vibrant colors for charts
const COLORS = ["#8b5cf6", "#3b82f6", "#10b981", "#f59e0b"];

export function AnalyticsSection() {
  const { language } = useLanguage();

  // Dynamically attach translated months
  const translatedRevenueData = rawRevenueData.map((item, i) => ({
    ...item,
    month: t(translations, language, "analytics.months")[i],
  }));
  const translatedOrdersData = rawOrdersData.map((item, i) => ({
    ...item,
    month: t(translations, language, "analytics.months")[i],
  }));
  const translatedCustomerData = rawCustomerData.map((item, i) => ({
    ...item,
    month: t(translations, language, "analytics.months")[i],
  }));

  // Dynamically attach translated categories
  const translatedProductData = rawProductData.map((item, i) => ({
    ...item,
    name: t(translations, language, "analytics.categories")[i],
  }));

  return (
    <section
      id="analytics"
      className="pt-8 md:pt-10 lg:pt-12 pb-20 bg-gradient-to-b from-muted/30 to-background border-y border-border/50 relative"
    >
      <div className="max-w-[1600px] mx-auto px-4 md:px-6">
        {/* Header */}
        <div className="grid grid-cols-1 md:grid-cols-3 items-end mb-12 gap-6">
          <div className="md:col-span-2 max-w-2xl md:ml-8">
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl mb-4 bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70">
              {t(translations, language, "analytics.title")}
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {t(translations, language, "analytics.subtitle")}
            </p>
          </div>
          {/* Badge */}
          <div className="md:col-span-1 justify-self-end">
            <div className="flex items-center gap-2 text-sm font-semibold text-emerald-700 bg-emerald-100 px-5 py-2.5 rounded-full shadow-sm border border-emerald-200 animate-[pulse_3s_ease-in-out_infinite]">
              <TrendingUpIcon className="h-4 w-4 text-emerald-700" />
              {t(translations, language, "analytics.badge")}
            </div>
          </div>
        </div>

        {/* Dashboard Layout */}
        <div className="rounded-2xl border border-border/50 bg-card/80 backdrop-blur-xl p-4 md:p-8 shadow-2xl">
          {/* Summary Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-8">
            <Card className="shadow-sm border-border/50 bg-background/50 hover:bg-background transition-colors">
              <CardContent className="p-4 md:p-6">
                <div className="flex items-center justify-between space-y-0 pb-2">
                  <p className="text-sm font-medium text-muted-foreground">
                    {t(translations, language, "analytics.summary.revenue")}
                  </p>
                  <div className="p-2 bg-emerald-100 rounded-lg">
                    <DollarSignIcon className="h-4 w-4 text-emerald-600" />
                  </div>
                </div>
                <div className="text-2xl md:text-3xl font-bold mt-2">
                  84.5{t(translations, language, "analytics.currencySuffixM")}{" "}
                  {t(translations, language, "analytics.currencyName")}
                </div>
                <p className="text-xs font-medium text-emerald-500 flex items-center mt-2">
                  <TrendingUpIcon className="h-3 w-3 mr-1" />
                  {t(
                    translations,
                    language,
                    "analytics.summary.revenueCompare",
                  )}
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-sm border-border/50 bg-background/50 hover:bg-background transition-colors">
              <CardContent className="p-4 md:p-6">
                <div className="flex items-center justify-between space-y-0 pb-2">
                  <p className="text-sm font-medium text-muted-foreground">
                    {t(translations, language, "analytics.summary.orders")}
                  </p>
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <PackageIcon className="h-4 w-4 text-blue-600" />
                  </div>
                </div>
                <div className="text-2xl md:text-3xl font-bold mt-2">2,578</div>
                <p className="text-xs font-medium text-emerald-500 flex items-center mt-2">
                  <TrendingUpIcon className="h-3 w-3 mr-1" />
                  {t(translations, language, "analytics.summary.ordersCompare")}
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-sm border-border/50 bg-background/50 hover:bg-background transition-colors">
              <CardContent className="p-4 md:p-6">
                <div className="flex items-center justify-between space-y-0 pb-2">
                  <p className="text-sm font-medium text-muted-foreground">
                    {t(translations, language, "analytics.summary.customers")}
                  </p>
                  <div className="p-2 bg-violet-100 rounded-lg">
                    <UsersIcon className="h-4 w-4 text-violet-600" />
                  </div>
                </div>
                <div className="text-2xl md:text-3xl font-bold mt-2">1,429</div>
                <p className="text-xs font-medium text-emerald-500 flex items-center mt-2">
                  <TrendingUpIcon className="h-3 w-3 mr-1" />
                  {t(
                    translations,
                    language,
                    "analytics.summary.customersCompare",
                  )}
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-sm border-border/50 bg-background/50 hover:bg-background transition-colors">
              <CardContent className="p-4 md:p-6">
                <div className="flex items-center justify-between space-y-0 pb-2">
                  <p className="text-sm font-medium text-muted-foreground">
                    {t(translations, language, "analytics.summary.avgOrder")}
                  </p>
                  <div className="p-2 bg-amber-100 rounded-lg">
                    <DollarSignIcon className="h-4 w-4 text-amber-600" />
                  </div>
                </div>
                <div className="text-2xl md:text-3xl font-bold mt-2">
                  32.7{t(translations, language, "analytics.currencySuffixK")}{" "}
                  {t(translations, language, "analytics.currencyName")}
                </div>
                <p className="text-xs font-medium text-emerald-500 flex items-center mt-2">
                  <TrendingUpIcon className="h-3 w-3 mr-1" />
                  {t(
                    translations,
                    language,
                    "analytics.summary.avgOrderCompare",
                  )}
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Charts Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Revenue Chart */}
            <Card className="lg:col-span-2 shadow-sm border-border/50 bg-background/50">
              <CardHeader>
                <CardTitle className="text-lg font-bold">
                  {t(translations, language, "analytics.charts.revenueTitle")}
                </CardTitle>
                <CardDescription>
                  {t(translations, language, "analytics.charts.revenueDesc")}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                      data={translatedRevenueData}
                      margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
                    >
                      <defs>
                        <linearGradient
                          id="colorRevenue"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop
                            offset="5%"
                            stopColor="#8b5cf6"
                            stopOpacity={0.4}
                          />
                          <stop
                            offset="95%"
                            stopColor="#8b5cf6"
                            stopOpacity={0}
                          />
                        </linearGradient>
                      </defs>
                      <CartesianGrid
                        strokeDasharray="3 3"
                        vertical={false}
                        stroke="hsl(var(--border))"
                        opacity={0.5}
                      />
                      <XAxis
                        dataKey="month"
                        axisLine={false}
                        tickLine={false}
                        tick={{
                          fill: "hsl(var(--muted-foreground))",
                          fontSize: 12,
                          fontWeight: 500,
                        }}
                        dy={10}
                      />
                      <YAxis
                        axisLine={false}
                        tickLine={false}
                        tick={{
                          fill: "hsl(var(--muted-foreground))",
                          fontSize: 12,
                          fontWeight: 500,
                        }}
                        tickFormatter={(value) =>
                          `${value / 1000}${t(translations, language, "analytics.currencySuffixM")}`
                        }
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "hsl(var(--card))",
                          borderColor: "hsl(var(--border))",
                          borderRadius: "12px",
                          boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
                          fontWeight: 600,
                        }}
                        itemStyle={{ color: "#8b5cf6" }}
                        formatter={(value) => [
                          `${value}${t(translations, language, "analytics.currencySuffixK")} ${t(translations, language, "analytics.currencyName")}`,
                          t(
                            translations,
                            language,
                            "analytics.charts.revenueLabel",
                          ),
                        ]}
                      />
                      <Area
                        type="monotone"
                        dataKey="revenue"
                        stroke="#8b5cf6"
                        strokeWidth={3}
                        fillOpacity={1}
                        fill="url(#colorRevenue)"
                        // This hides the dots initially
                        dot={false}
                        // This defines the large dot that appears on hover
                        activeDot={{
                          r: 8,
                          fill: "#8b5cf6",
                          stroke: "#fff",
                          strokeWidth: 2,
                        }}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Product Performance Chart */}
            <Card className="md:col-span-1 shadow-sm border-border/50 bg-background/50">
              <CardHeader>
                <CardTitle className="text-lg font-bold">
                  {t(translations, language, "analytics.charts.productsTitle")}
                </CardTitle>
                <CardDescription>
                  {t(translations, language, "analytics.charts.productsDesc")}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[300px] w-full flex flex-col items-center justify-center">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={translatedProductData}
                        cx="50%"
                        cy="50%"
                        innerRadius={65}
                        outerRadius={85}
                        paddingAngle={5}
                        dataKey="value"
                        stroke="none"
                      >
                        {translatedProductData.map((entry, index) => (
                          <Cell
                            key={`cell-${index}`}
                            fill={COLORS[index % COLORS.length]}
                          />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "hsl(var(--card))",
                          borderColor: "hsl(var(--border))",
                          borderRadius: "12px",
                          fontWeight: 600,
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="w-full grid grid-cols-2 gap-3 mt-2">
                    {translatedProductData.map((entry, index) => (
                      <div
                        key={index}
                        className="flex items-center text-xs font-medium text-foreground/80"
                      >
                        <div
                          className="w-3 h-3 rounded-full mr-2 flex-shrink-0"
                          style={{
                            backgroundColor: COLORS[index % COLORS.length],
                          }}
                        />
                        <span className="truncate">{entry.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Orders Chart */}
            <Card className="shadow-sm border-border/50 bg-background/50">
              <CardHeader>
                <CardTitle className="text-lg font-bold">
                  {t(translations, language, "analytics.charts.ordersTitle")}
                </CardTitle>
                <CardDescription>
                  {t(translations, language, "analytics.charts.ordersDesc")}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[250px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={translatedOrdersData}
                      margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                    >
                      <CartesianGrid
                        strokeDasharray="3 3"
                        vertical={false}
                        stroke="hsl(var(--border))"
                        opacity={0.5}
                      />
                      <XAxis
                        dataKey="month"
                        axisLine={false}
                        tickLine={false}
                        interval={0}
                        height={60}
                        tick={{
                          fill: "hsl(var(--muted-foreground))",
                          fontSize: 12,
                          fontWeight: 500,
                          angle: -35,
                        }}
                        textAnchor="end"
                        dy={10}
                      />
                      <YAxis
                        axisLine={false}
                        tickLine={false}
                        tick={{
                          fill: "hsl(var(--muted-foreground))",
                          fontSize: 12,
                          fontWeight: 500,
                        }}
                      />
                      <Tooltip
                        cursor={{ fill: "rgba(148,163,184,0.6)" }}
                        contentStyle={{
                          backgroundColor: "hsl(var(--card))",
                          borderColor: "hsl(var(--border))",
                          borderRadius: "12px",
                          fontWeight: 600,
                        }}
                      />
                      <Bar
                        dataKey="orders"
                        name={t(
                          translations,
                          language,
                          "analytics.charts.ordersLabel",
                        )}
                        fill="#3b82f6"
                        radius={[4, 4, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Customer Activity Chart */}
            <Card className="md:col-span-1 lg:col-span-2 shadow-sm border-border/50 bg-background/50">
              <CardHeader>
                <CardTitle className="text-lg font-bold">
                  {t(translations, language, "analytics.charts.customersTitle")}
                </CardTitle>
                <CardDescription>
                  {t(translations, language, "analytics.charts.customersDesc")}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[250px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart
                      data={translatedCustomerData}
                      margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                    >
                      <CartesianGrid
                        strokeDasharray="3 3"
                        vertical={false}
                        stroke="hsl(var(--border))"
                        opacity={0.5}
                      />
                      <XAxis
                        dataKey="month"
                        axisLine={false}
                        tickLine={false}
                        tick={{
                          fill: "hsl(var(--muted-foreground))",
                          fontSize: 12,
                          fontWeight: 500,
                        }}
                        dy={10}
                      />
                      <YAxis
                        axisLine={false}
                        tickLine={false}
                        tick={{
                          fill: "hsl(var(--muted-foreground))",
                          fontSize: 12,
                          fontWeight: 500,
                        }}
                      />
                      <Tooltip
                        wrapperStyle={{ transition: "all 0.2s ease" }}
                        contentStyle={{
                          backgroundColor: "hsl(var(--card))",
                          borderColor: "hsl(var(--border))",
                          borderRadius: "12px",
                          fontWeight: 600,
                        }}
                      />
                      <Line
                        type="monotone"
                        dataKey="new"
                        name={t(
                          translations,
                          language,
                          "analytics.charts.newCustomers",
                        )}
                        stroke="#10b981"
                        strokeWidth={3}
                        isAnimationActive={true}
                        animationDuration={900}
                        dot={{ r: 4, strokeWidth: 2 }}
                        activeDot={{
                          r: 7,
                          strokeWidth: 2,
                          style: { transition: "all 0.25s ease" },
                        }}
                      />
                      <Line
                        type="monotone"
                        dataKey="returning"
                        name={t(
                          translations,
                          language,
                          "analytics.charts.returningCustomers",
                        )}
                        stroke="#f59e0b"
                        strokeWidth={3}
                        isAnimationActive={true}
                        animationDuration={900}
                        dot={{ r: 4, strokeWidth: 2 }}
                        activeDot={{
                          r: 7,
                          strokeWidth: 2,
                          style: { transition: "all 0.25s ease" },
                        }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
