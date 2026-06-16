import {
  ArrowUpRightIcon,
  CheckCircle2Icon,
  ClockIcon,
  TrendingUpIcon,
  UsersIcon,
  ActivityIcon,
  ArrowUpIcon,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const metrics = [
  {
    label: "Active employees",
    value: "128",
    change: "+12.4%",
    icon: UsersIcon,
    iconBg: "bg-primary/10",
    iconColor: "text-primary",
  },
  {
    label: "Coaching sessions",
    value: "34",
    change: "+8 this week",
    icon: TrendingUpIcon,
    iconBg: "bg-accent/20",
    iconColor: "text-accent-foreground",
  },
  {
    label: "Open follow-ups",
    value: "18",
    change: "6 due today",
    icon: ClockIcon,
    iconBg: "bg-amber-500/10",
    iconColor: "text-amber-600",
  },
  {
    label: "Completion rate",
    value: "96%",
    change: "+3.2%",
    icon: CheckCircle2Icon,
    iconBg: "bg-emerald-500/10",
    iconColor: "text-emerald-600",
  },
];

const chartData = [
  { period: "P1", value: 52 },
  { period: "P2", value: 68 },
  { period: "P3", value: 61 },
  { period: "P4", value: 75 },
  { period: "P5", value: 86 },
  { period: "P6", value: 93 },
];

const activity = [
  {
    title: "Quarterly coaching plan completed",
    team: "Operations",
    time: "2h ago",
    status: "Success" as const,
  },
  {
    title: "New employee onboarding profile",
    team: "Customer Success",
    time: "4h ago",
    status: "New" as const,
  },
  {
    title: "Performance check-in awaiting review",
    team: "Sales",
    time: "Yesterday",
    status: "Pending" as const,
  },
];

const systemStatus = [
  { label: "Employee records", value: 98 },
  { label: "Coaching notes", value: 84 },
  { label: "Review cycles", value: 72 },
];

export default function HomePage() {
  const maxChart = Math.max(...chartData.map((d) => d.value));

  return (
    <div className="space-y-5">
      {/* ── Hero overview card ── */}
      <section className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
        <Card className="overflow-hidden border-0 bg-primary text-primary-foreground shadow-md">
          <CardHeader className="pb-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <span className="inline-flex items-center rounded-md border border-white/20 bg-white/10 px-2 py-0.5 text-xs font-medium text-primary-foreground/80">
                  Executive overview
                </span>
                <h2 className="mt-3 max-w-3xl text-xl font-bold leading-7 text-primary-foreground md:text-2xl md:leading-8">
                  People operations, coaching, and performance in one workspace.
                </h2>
                <p className="mt-2 max-w-2xl text-[15px] leading-6 text-primary-foreground/60">
                  Track employee health, coaching momentum, and operational
                  follow-through with a clean management dashboard.
                </p>
              </div>
              <Button
                className="shrink-0 bg-accent text-accent-foreground hover:bg-accent/90 border-0 font-semibold"
              >
                Review insights
                <ArrowUpRightIcon />
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-xs transition-colors hover:bg-white/10"
                >
                  <div className="flex items-center justify-between">
                    <span className={`flex size-7 items-center justify-center rounded-lg bg-white/10`}>
                      <metric.icon className="size-3.5 text-primary-foreground/80" />
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-accent">
                      <ArrowUpIcon className="size-2.5" />
                      {metric.change}
                    </span>
                  </div>
                  <p className="mt-4 text-xl font-bold leading-7 text-primary-foreground">{metric.value}</p>
                  <p className="text-xs text-primary-foreground/50">{metric.label}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* System status */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>System status</CardTitle>
                <CardDescription>Live readiness across key workflows.</CardDescription>
              </div>
              <span className="flex size-2 rounded-full bg-emerald-500 shadow-[0_0_0_3px_theme(colors.emerald.500/20)]" />
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {systemStatus.map(({ label, value }) => (
              <div key={label} className="space-y-1.5">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium">{label}</span>
                  <span className="font-semibold text-primary">{value}%</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-primary transition-all"
                    style={{ width: `${value}%` }}
                  />
                </div>
              </div>
            ))}
            <div className="mt-2 rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-3 text-sm text-emerald-700 dark:text-emerald-300">
              All core workflows are healthy and ready for today&apos;s review
              cadence.
            </div>
          </CardContent>
        </Card>
      </section>

      {/* ── Performance trend + Activity ── */}
      <section className="grid gap-4 lg:grid-cols-[1fr_0.8fr]">
        {/* Bar chart */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Performance trend</CardTitle>
                <CardDescription>
                  Coaching and employee engagement over the last six periods.
                </CardDescription>
              </div>
              <Badge variant="secondary" className="text-xs">
                <ActivityIcon className="size-3" />
                Live
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex h-56 items-end gap-2 rounded-xl border bg-muted/30 px-4 pb-4 pt-5">
              {chartData.map((item, index) => {
                const heightPct = (item.value / maxChart) * 100;
                const isLast = index === chartData.length - 1;
                return (
                  <div key={item.period} className="flex flex-1 flex-col items-center gap-1.5">
                    <span className="text-[10px] font-semibold text-muted-foreground">
                      {item.value}
                    </span>
                    <div className="relative w-full group">
                      <div
                        className={`w-full rounded-t-md transition-all ${
                          isLast
                            ? "bg-accent"
                            : "bg-primary/70 group-hover:bg-primary"
                        }`}
                        style={{ height: `${(heightPct / 100) * 160}px` }}
                        title={`Period ${item.period}: ${item.value}`}
                      />
                    </div>
                    <span className="text-[10px] text-muted-foreground">{item.period}</span>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Recent activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent activity</CardTitle>
            <CardDescription>Latest updates from the workspace.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {activity.map((item) => (
              <div
                key={item.title}
                className="flex items-start gap-3 rounded-xl border p-3 transition-colors hover:bg-muted/40"
              >
                {/* Status dot */}
                <span
                  className={`mt-1 size-2 shrink-0 rounded-full ${
                    item.status === "Success"
                      ? "bg-emerald-500"
                      : item.status === "Pending"
                        ? "bg-amber-500"
                        : "bg-primary"
                  }`}
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{item.title}</p>
                  <p className="text-xs text-muted-foreground">
                    {item.team} · {item.time}
                  </p>
                </div>
                <Badge
                  variant={
                    item.status === "Success"
                      ? "success"
                      : item.status === "Pending"
                        ? "warning"
                        : "secondary"
                  }
                >
                  {item.status}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
