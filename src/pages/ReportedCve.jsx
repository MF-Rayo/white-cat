import { Suspense, useMemo } from "react"
import { endpoints } from "@/lib/api"
import { fetchData } from "@/hooks/useFetch"
import { CustomHead } from "@/components/Header";
import { TableCve } from "@/components/ui/table/Cve"
import { TableCveSkeleton } from "@/components/ui/skeleton/table/Cve"

import ErrorBoundary from "@/hooks/ErrorBoundary"

import Bone from "@/components/ui/skeleton/Skeleton"

import { FilterBar, FilterProvider,
  DropdownFilter, useMetricFilters } from "metricui";

const FILTERS = [
    { 
        key:       "date",
        label:     "Today CVE",
        allLabel:  "Today CVE",
        field:     "filter_date",
        param:     "date", 
        endpoint:  endpoints.cveDate
    },
    { 
        key:       "cvss3",
        label:     "Severity CVSS 3.1",
        allLabel:  "All Severity",
        field:     "filter_cvss3",
        param:     "cvss3", 
        endpoint:  endpoints.cveCvss3
    },
    { 
        key:       "cvss4",
        label:     "Severity CVSS 4.0",
        allLabel:  "All Severity",
        field:     "filter_cvss4",
        param:     "cvss4", 
        endpoint:  endpoints.cveCvss4 
    },
]

function CveFilters () {
    return(
        <FilterBar className="card-metricui">
            {FILTERS.map(({  key, label, allLabel, field, endpoint }) => (
                <DropdownFilter
                    key={key}
                    label={label}
                    allLabel={allLabel}
                    field={field}
                    options={fetchData(endpoint).read()}
                    showAll
                />
            ))}
        </FilterBar>
    )
}


function CveBody({apiData}){
    const data = apiData.read()
    
    return(
        <>
            <div className="pt-(--padding)">
                <TableCve data={data}/>
            </div>
        </>
    )
}


function Cve (){
    const filters = useMetricFilters();
    const params = new URLSearchParams();

    FILTERS.forEach((filter) => {
        const rawValue = filters?.dimensions?.[filter.field];
        
        if (!rawValue || rawValue === "all") {
            return;
        }

        if (Array.isArray(rawValue)) {
            const firstValid = rawValue.find((item) => item && item !== "all");
            if (firstValid) {
                params.set(filter.param, firstValid);
            }
        } else {
            params.set(filter.param, rawValue);
        }
    });

    const query = params.toString()
    const url = query ? `${endpoints.cve}?${query}` : endpoints.cve
    const apiData = useMemo(() => fetchData(url), [url])

    return(
        <ErrorBoundary>
        <div className="w-full p-(--padding)">
            <CustomHead title={"Reported CVE"} />
            <Suspense fallback={
                <FilterBar className="card-metricui">
                {Array.from({ length: 3 }, (_, i) => (
                    <Bone key={i} className="h-8 w-30 rounded-md" />
                ))}
                </FilterBar>
            }>
                <CveFilters key={url} />
            </Suspense>
            <Suspense fallback={<TableCveSkeleton searchable />}> 
                <CveBody apiData={apiData}/>
            </Suspense>
        </div>
        </ErrorBoundary>
    )
}  

export function CvePage(){
    return(
        <FilterProvider>
            <Cve/>
        </FilterProvider>
    )
}