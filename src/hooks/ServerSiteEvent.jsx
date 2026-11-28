import { createContext, useContext, useState, useEffect } from "react";
import { fetchData } from "@/hooks/useFetch";
import { endpoints } from "@/lib/api";

const DashboardSummaryContext = createContext(null);

export function DashboardSummaryProvider({ children }) {
  const initialData = fetchData(endpoints.summary).read();
  const [data, setData] = useState(initialData);

  useEffect(() => {
    const es = new EventSource(endpoints.summarySSE, { withCredentials: true });

    const onUpdate = (event) => {
      try {
        setData(JSON.parse(event.data));
      } catch (e) {
        console.warn("SSE: Error", e);
      }
    };

    es.addEventListener("update", onUpdate);

    es.onerror = () => {
      if (es.readyState === EventSource.CLOSED) {
        console.warn("SSE cerrado definitivamente");
      }
    };

    return () => {
      es.removeEventListener("update", onUpdate);
      es.close();
    };
  }, []);

  return (
    <DashboardSummaryContext.Provider value={data}>
      {children}
    </DashboardSummaryContext.Provider>
  );
}

export function useDashboardSummary() {
  const ctx = useContext(DashboardSummaryContext);
  return ctx;
}