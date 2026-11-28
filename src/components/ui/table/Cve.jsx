import { useMemo } from "react";
import { hashToColorSeverity }  from "@/lib/hashColor"
import { CustomBadge } from "@/components/ui/badge/Badge";
import { FormatDate } from "@/components/ui/date/FormatDate"
import { DataDetails } from "@/components/ui/details/cvss"

import { DataTable, MetricProvider } from "metricui";


export function TableCve({ data }){

  const columns = useMemo(() => [
    { key: "cve_id", header: "CVE", type: "text"},
    { key: "cvss31_base_score", header: "CVSS v3.1", type: "text"},
    { key: "cvss31_severity", header: "Severity",
      render: (cvss31_severity) => {
        const color = hashToColorSeverity(cvss31_severity);
        return (<CustomBadge color={color} title={cvss31_severity}/>);
      }
    },
    { key: "cvss31_attack_complexity", header: "Attack Complexity",
      render: (cvss31_attack_complexity) => {
        const color = hashToColorSeverity(cvss31_attack_complexity);
        return (<CustomBadge color={color} title={cvss31_attack_complexity}/>);
      }
    },
    { key: "cvss40_base_score", header: "CVSS v4.0", type: "text"},
    { key: "cvss40_severity", header: "Severity",
      render: (cvss40_severity) => {
        const color = hashToColorSeverity(cvss40_severity);
        return (<CustomBadge color={color} title={cvss40_severity}/>);
      }
    },
    { key: "cvss40_attack_complexity", header: "Attack Complexity",
      render: (cvss40_attack_complexity) => {
        const color = hashToColorSeverity(cvss40_attack_complexity);
        return (<CustomBadge color={color} title={cvss40_attack_complexity}/>);
      }
    },
    {
      key: "published",
      header: "Published UTC/LOCAL",
      render: (cvssData) => {
        const dateVal = typeof cvssData === "string" ? cvssData : null;
        return (<FormatDate date={dateVal}/>);
      },
    },
  ], []);

  return(
    <div className="pt-(--pd)">
      <MetricProvider exportable>
        <DataTable
            data={data}
            columns={columns}
            searchable
            pageSize={10}
            className="card-metricui"
            renderExpanded={(row) => <DataDetails data={row} />}
        />
      </MetricProvider>
    </div>
  )
}