import { Suspense, useMemo } from "react";
import { CustomHead } from "@/components/Header";

import ErrorBoundary from "@/hooks/ErrorBoundary"

import { KpiCard, DonutChart, AreaChart } from "metricui";

import { TopSource } from "@/components/ui/table/Source";
import { TablePost } from "@/components/ui/table/Posts"
import { FormatDate } from "@/components/ui/date/FormatDate"
import { DashboardMap } from "@/components/ui/map/SimpleMap";

import Bone from "@/components/ui/skeleton/Skeleton"
import { MapSkeleton } from "@/components/ui/skeleton/map/Ioc"
import { KpiCardSkeleton } from "@/components/ui/skeleton/card/Kpi"
import { TableGroupSkeleton } from "@/components/ui/skeleton/table/Groups"
import { TableSourceSkeleton } from "@/components/ui/skeleton/table/Source"
import { AreaChartSkeleton } from "@/components/ui/skeleton/chart/AreaChart"
import { DonutChartSkeleton } from "@/components/ui/skeleton/chart/DonutChart"

import { DashboardSummaryProvider, useDashboardSummary  } from "@/hooks/ServerSiteEvent";

function buildKpiData(data) { 
    
    return [
        {
            title:           "Today's IOC",
            value:           data.ioc.today,
            comparison:      data.ioc.yesterday,
            comparisonLabel: "vs yesterday",
            sparkline:       data.ioc.sparkline,
        },
        {
            title:           "IOC Of The Week",
            value:           data.ioc.week,
            comparison:      data.ioc.last_week,
            comparisonLabel: "vs last week",
            sparkline:       data.ioc.sparkline,
        },
        {
            title:           "IOC Sources",
            value:           data.sources.today,
            comparison:      data.sources.yesterday,
            comparisonLabel: "vs last week",
            sparkline:       data.sources.sparkline,
        },
        {
            title:           "Active Group Posts",
            value:           data.groups.posts,
            comparison:      data.groups.posts_yesterday,
            comparisonLabel: "vs last week",
            sparkline:       data.groups.sparkline,
        }
    ]
}

export function DashboardBody() {

    const data = useDashboardSummary()
    const kpiData = useMemo(() => buildKpiData(data), [data])

    return (
        <>
        <CustomHead title="Dashboard" children={<FormatDate date={data.updated} type={"horizontal"}/>} />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-(--gap)">
            {kpiData.map(({ title, value, comparison, comparisonLabel, sparkline }) => (
                <KpiCard
                    key={title}
                    title={title}
                    value={value}
                    format="number"
                    comparison={{ value: comparison }}
                    comparisonLabel={comparisonLabel}
                    sparkline={{
                        data: sparkline,
                        type: "line",
                        interactive: true,
                    }}
                    className="card-metricui"
                />
            ))}
        </div> 

        <div className="pt-(--padding) grid grid-cols-1 lg:grid-cols-6 gap-(--gap)">
            <div className="lg:col-span-4">
                <AreaChart
                    data={data.ioc.chart}
                    title="IOC OF THE WEEK"
                    format={{ style: "number" }}
                    curve="natural"
                    enablePoints={true}
                    pointSize={8}
                    pointColor={["var(--primary)"]}
                    pointBorderColor={["var(--background)"]}
                    colors={["var(--primary)"]}
                    className="card-metricui"
                />
            </div>
            <div className="lg:col-span-2">
                <DonutChart
                    data={data.tops.threat}
                    centerValue={data.tops.threat.length}
                    centerLabel="Total"
                    title="Top Threat Today"
                    enableArcLabels
                    enableArcLinkLabels
                    arcLabelsSkipAngle={15}
                    arcLinkLabelsSkipAngle={15}
                    className="card-metricui h-full"
                    legend={false}
                />
            </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-(--gap) py-(--padding) items-stretch">
            <DashboardMap data={data.tops.source}/>
            <TopSource data={data.tops.source}/>
            <DonutChart
                data={data.groups.today}
                centerValue={data.groups.today.length}
                centerLabel="Total"
                title="Active Groups"
                enableArcLabels
                enableArcLinkLabels
                arcLabelsSkipAngle={15}
                arcLinkLabelsSkipAngle={15}
                className="card-metricui h-full"
                legend={false}
            /> 
        </div>

        <TablePost data={data.posts} />
        </>
    );
}

function DashboardLoading(){
    return(
        <>
        <CustomHead title="Dashboard" children={<Bone className="h-5 w-62" />} />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-(--gap)">
            {Array.from({ length: 4 }, (_, i) => (
                <KpiCardSkeleton key={i} />
            ))}
        </div>
        <div className="pt-(--padding) grid grid-cols-1 lg:grid-cols-6 gap-(--gap)">
            <div className="lg:col-span-4">
                <AreaChartSkeleton/>
            </div>
            <div className="lg:col-span-2">
                <DonutChartSkeleton/>
            </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-(--gap) py-(--padding) items-stretch">
            <MapSkeleton/>
            <TableSourceSkeleton/>
            <DonutChartSkeleton/>
        </div>
        <TableGroupSkeleton row={5}/>
        </>
    )
}

export function Dashboard() {
  return (
    <ErrorBoundary>
      <div className="w-full p-(--padding)">
        <Suspense fallback={<DashboardLoading />}>
          <DashboardSummaryProvider>
            <DashboardBody />
          </DashboardSummaryProvider>
        </Suspense>
      </div>
    </ErrorBoundary>
  );
}