import { Suspense, useMemo } from "react"
import { endpoints } from "@/lib/api"
import { fetchData } from "@/hooks/useFetch"

import ErrorBoundary from "@/hooks/ErrorBoundary"

import { CustomHead } from "@/components/Header"
import { TablePost } from "@/components/ui/table/Posts"
import { KpiCard, MetricProvider, DataTable } from "metricui"
import { KpiCardSkeleton } from "@/components/ui/skeleton/card/Kpi"
import { TableGroupSkeleton } from "@/components/ui/skeleton/table/Groups"

const sum = (arr = []) => arr.reduce((a, b) => a + b, 0)

const pageSize = 10

function buildKpiData(summary) {
    const s7  = summary.last_7_days.sparkline
    const s30 = summary.last_30_days.sparkline
    const s90 = summary.last_90_days.sparkline

    const yesterday = s7.at(-2)
    const prev7     = sum(s30.slice(-14, -7))
    const prev30    = sum(s90.slice(-60, -30))

    return [
        {
            title:           "Posts this year",
            value:           summary.stats.posts_year,
            comparison:      prev30,
            comparisonLabel: "Total",
            sparkline:       [],
        },
        {
            title:           "Posts today",
            value:           summary.today.total_reports,
            comparison:      yesterday,
            comparisonLabel: "vs yesterday",
            sparkline:       s7,
        },
        {
            title:           "Posts this week",
            value:           summary.last_7_days.total_reports,
            comparison:      prev7,
            comparisonLabel: "vs last week",
            sparkline:       s7,
        },
        {
            title:           "Posts this month",
            value:           summary.last_30_days.total_reports,
            comparison:      prev30,
            comparisonLabel: "vs last month",
            sparkline:       s30,
        },
        {
            title:           "Posts last 3 months",
            value:           summary.last_90_days.total_reports,
            comparison:      prev30,
            comparisonLabel: "Total",
            sparkline:       s90,
        },
    ]
}

function GroupBody({ apiData }) {
    const  data = apiData.read()
    const { summary } = data

    const kpiData = useMemo(() => buildKpiData(summary), [summary])

    return (
        <>
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-(--gap)">
            {kpiData.map(({ title, value, comparison, comparisonLabel, sparkline }) => (
                <KpiCard
                    key={title}
                    title={title}
                    value={value}
                    format="number"
                    comparison={comparison != null ? { value: comparison } : undefined}
                    comparisonLabel={comparisonLabel}
                    sparkline={sparkline.length ? {
                        data: sparkline,
                        type: "line",
                        interactive: true,
                    } : undefined}
                    className="card-metricui"
                />
            ))}
        </div>
        
        <MetricProvider exportable>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-(--gap) py-(--padding)">
            <div className="col-span-2">
                <TablePost data={data.posts} />
            </div>

            <DataTable
                data={summary.today.groups}
                title="Today"
                pageSize={5}
                searchable
                className="card-metricui"
            />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-(--gap)">
            <DataTable
                data={summary.last_7_days.groups}
                title="Last 7 Days"
                pageSize={pageSize}
                searchable
                className="card-metricui"
            />

            <DataTable
                data={summary.last_30_days.groups}
                title="Last 30 Days"
                pageSize={pageSize}
                searchable
                className="card-metricui"
            />

            <DataTable
                data={summary.last_90_days.groups}
                title="Last 90 Days"
                pageSize={pageSize}
                searchable
                className="card-metricui"
            />
        </div>
        </MetricProvider>
        </>
    )
}


function GroupLoading(){
    return(
        <>
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-(--gap)">
            {Array.from({ length: 5 }, (_, i) => (
                <KpiCardSkeleton key={i} />
            ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-(--gap) py-(--padding)">
            <div className="col-span-2">
                <TableGroupSkeleton/>
            </div>
            <TableGroupSkeleton/>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-(--gap)">
            <TableGroupSkeleton row={10}/>
            <TableGroupSkeleton row={10}/>
            <TableGroupSkeleton row={10}/>
        </div>
        </>
    )
}


export function GroupsPage() {
    const apiData = useMemo(() => fetchData(endpoints.activeGroups), [])

    return (
        <ErrorBoundary>
        <div className="w-full p-(--padding)">
            <CustomHead title="Active Groups" />
            <Suspense fallback={<GroupLoading/>}>
                <GroupBody apiData={apiData} />
            </Suspense>
        </div>
        </ErrorBoundary>
    )
}