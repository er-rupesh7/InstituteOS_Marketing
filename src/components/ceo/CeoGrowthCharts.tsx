import type { CeoGrowthPoint } from "@/lib/ceo/dashboard";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function CeoGrowthCharts({
  growthSeries,
  planBreakdown,
}: {
  growthSeries: CeoGrowthPoint[];
  planBreakdown: { code: string; name: string; count: number }[];
}) {
  const maxStudents = Math.max(1, ...growthSeries.map((g) => g.students));
  const maxInstitutes = Math.max(1, ...growthSeries.map((g) => g.institutes));
  const totalPlans = Math.max(
    1,
    planBreakdown.reduce((sum, p) => sum + p.count, 0),
  );

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <Card className="lg:col-span-8">
        <CardHeader>
          <CardTitle>6-Month Platform Growth (Database Cohorts)</CardTitle>
          <CardDescription>
            New institutes and student enrollments grouped by creation month in
            Supabase.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-6 items-end gap-3 pt-4">
            {growthSeries.map((point) => {
              const studentHeight = Math.max(
                8,
                Math.round((point.students / maxStudents) * 140),
              );
              const instituteHeight = Math.max(
                8,
                Math.round((point.institutes / maxInstitutes) * 140),
              );

              return (
                <div
                  key={point.monthKey}
                  className="flex flex-col items-center gap-2"
                >
                  <div className="flex h-40 w-full items-end justify-center gap-1.5 rounded-xl bg-slate-50 px-2 pb-2">
                    <div
                      title={`${point.institutes} institutes`}
                      className="w-4 rounded-t-md bg-indigo-600 transition-all"
                      style={{
                        height:
                          point.institutes === 0 ? "4px" : `${instituteHeight}px`,
                      }}
                    />
                    <div
                      title={`${point.students} students`}
                      className="w-4 rounded-t-md bg-cyan-500 transition-all"
                      style={{
                        height:
                          point.students === 0 ? "4px" : `${studentHeight}px`,
                      }}
                    />
                  </div>
                  <div className="text-center">
                    <p className="text-[11px] font-semibold text-slate-700">
                      {point.label}
                    </p>
                    <p className="text-[10px] text-slate-500">
                      {point.institutes} org · {point.students} stu
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-4 flex flex-wrap gap-4 border-t border-slate-100 pt-3 text-xs text-slate-600">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-xs bg-indigo-600" />
              Institutes Onboarded
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-xs bg-cyan-500" />
              Students Enrolled
            </span>
          </div>
        </CardContent>
      </Card>

      <Card className="lg:col-span-4">
        <CardHeader>
          <CardTitle>SaaS Plan Distribution</CardTitle>
          <CardDescription>
            Active subscriptions across InstituteOS tiers.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {planBreakdown.map((plan) => {
            const pct = Math.round((plan.count / totalPlans) * 100);
            return (
              <div key={plan.code} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-slate-800">{plan.name}</span>
                  <span className="text-slate-500">
                    {plan.count} ({pct}%)
                  </span>
                </div>
                <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-indigo-600"
                    style={{ width: `${Math.max(4, pct)}%` }}
                  />
                </div>
              </div>
            );
          })}
        </CardContent>
      </Card>
    </div>
  );
}
