import { DataTable, MetricProvider } from "metricui";

export function TopSource({ data }){
    const formattedData = data?.map((item) => ({
        country: item.country,
        total: item.count
    }));
    
    return(
        <MetricProvider exportable>
            <DataTable
            title="TOP IOC SOURCES"
            data={formattedData}
            pageSize={5}
            className="card-metricui"
            columns={[
            {key: 'country', label: 'Country', type: 'text'},
            {key: 'total', label: 'Total', type: 'number'}]
            }/>
        </MetricProvider>
    )
}