import { Suspense, useMemo } from "react"
import { endpoints } from "@/lib/api"
import { fetchData } from "@/hooks/useFetch"
import { CustomHead } from "@/components/Header";
import { TableIoc } from "@/components/ui/table/Ioc"
import { TopSource } from "@/components/ui/table/Source"
import { IocMap } from "@/components/ui/map/SimpleMap"

import { TableSourceSkeleton } from "@/components/ui/skeleton/table/Source"
import { TableIocSkeleton } from "@/components/ui/skeleton/table/Ioc"
import { MapSkeleton } from "@/components/ui/skeleton/map/Ioc"

import ErrorBoundary from "@/hooks/ErrorBoundary"

import Bone from "@/components/ui/skeleton/Skeleton"

import { FilterBar, FilterProvider,
  DropdownFilter, useMetricFilters } from "metricui";

  
const FILTERS = [
    { 
        key:       "date",
        label:     "Today's IOC",
        allLabel:  "Today's IOC",
        field:     "filter_date",
        param:     "date", 
        endpoint:  endpoints.iocDate 
    },
    { 
        key:       "hour",       
        label:     "UTC Hours",        
        allLabel:  "All UTC Hours",        
        field:     "filter_hour",        
        param:     "hour",        
        endpoint:  endpoints.iocHour
    },
    { 

        key:       "malware",   
        label:     "Malware",       
        allLabel:  "All Malware",          
        field:     "filter_malware",     
        param:     "malware",     
        endpoint:  endpoints.iocMalware
    },
    { 
        key:       "type",      
        label:     "IOC Types",     
        allLabel:  "All IOC Types",        
        field:     "filter_type",        
        param:     "ioc_type",    
        endpoint:  endpoints.iocType
    },
    { 
        key:       "threat",    
        label:     "Threat Types",  
        allLabel:  "All Threat Types",     
        field:     "filter_threat_type", 
        param:     "threat_type", 
        endpoint:  endpoints.iocThreatType 
    },
    { 
        key:       "level",     
        label:     "Confidence Level", 
        allLabel:  "All Confidence Level", 
        field:     "filter_level",       
        param:     "confidence",  
        endpoint:  endpoints.iocConfidence
    },
    { 
        key:       "status",    
        label:     "Status",        
        allLabel:  "All Status",           
        field:     "filter_status",      
        param:     "status",      
        endpoint:  endpoints.iocStatus
    },
    { 
        key:       "source",    
        label:     "Sources",       
        allLabel:  "All Sources",          
        field:     "filter_source",      
        param:     "country",      
        endpoint:  endpoints.iocSource
    }
]

function IocFilters () {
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


function IocBody ({ apiData }) {

    const data = apiData.read()

    return(
        <>
            <div className="grid grid-cols-1 lg:grid-cols-6 gap-(--gap) pt-(--padding)">
                <div className="lg:col-span-4">
                    <TableIoc dataTable={data}/>
                </div>    
                    
                <div className="grid grid-cols-1 lg:col-span-2 gap-(--gap)">
                    <IocMap data={data}/>
                    <TopSource data={data.sources}/>
                </div> 
            </div>
        </>
    )
}

function IocLoading() {
    return(
        <>
        <div className="grid grid-cols-1 lg:grid-cols-6 gap-(--gap) pt-(--padding)">
            <div className="lg:col-span-4">
                <TableIocSkeleton 
                    badge
                    searchable
                    rows={8}
                    head={5}
                />
            </div>    
                
            <div className="grid grid-cols-1 lg:col-span-2 gap-(--gap)">
                <MapSkeleton/>
                <TableSourceSkeleton rows={5} />
            </div> 
        </div>
        </>
    )
}


export function Ioc(){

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
    const url = query ? `${endpoints.ioc}?${query}` : endpoints.ioc
    const apiData = useMemo(() => fetchData(url), [url])

    return(
        <ErrorBoundary>
        <div className="w-full p-(--padding)">
            <CustomHead title={"Reported IOC"} />
            <Suspense fallback={
                <FilterBar className="card-metricui">
                {Array.from({ length: 8 }, (_, i) => (
                    <Bone key={i} className="h-8 w-30 rounded-md" />
                ))}
                </FilterBar>
            }>
                <IocFilters key={url} />
            </Suspense>

            <Suspense fallback={<IocLoading/>}> 
                <IocBody apiData={apiData}/>
            </Suspense>
        </div>
        </ErrorBoundary>
    )
}

export function IocPage(){
    return(
        <FilterProvider>
            <Ioc/>
        </FilterProvider>
    )
}