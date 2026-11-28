import { useState } from "react";
import { CustomHead } from "@/components/Header";
import { DashboardNav } from "metricui";

const disclaimerData = {
    english: [
        {
            title: "Project Purpose",
            badge: "Educational",
            body: "This platform is a personal, self-taught project developed to advance full-stack engineering skills (React, Tailwind CSS, and FastAPI). It operates non-commercially; no data, subscriptions, or services are sold.",
        },
        {
            title: "Threat Intelligence Feeds",
            badge: "CTI Pipeline",
            body: "IOC data is retrieved approximately every 40 minutes via the official ThreatFox API and stored in this project's database, while active ransomware groups and victim posts are collected from Ransomware.live and Ransomware Look. All ingestion runs through official APIs or dedicated services rather than direct web scraping. For domain IOCs, URLScan.io captures a screenshot of compromised sites when the ThreatFox report indicates a confidence score of 90% or higher and active compromise. Victim posts are claims made by threat actors themselves and have not been independently verified.",
        },
        {
            title: "No Warranty & Ownership",
            badge: "Legal",
            body: "All trademarks, logos, and original content belong to their respective owners, and this project is not affiliated with any of the sources mentioned. Information is provided 'as is' for research purposes, without guarantees regarding completeness or real-time accuracy.",
        },
    ],

    spanish: [
        {
            title: "Propósito del Proyecto",
            badge: "Educativo",
            body: "Esta plataforma es un proyecto personal y autodidacta desarrollado para profundizar en el desarrollo full-stack (React, Tailwind CSS y FastAPI). Funciona de manera no comercial; no se vende ningún tipo de dato, servicio o suscripción.",
        },
        {
            title: "Fuentes de CTI e Indicadores",
            badge: "Pipeline CTI",
            body: "Los IOCs se obtienen aproximadamente cada 40 minutos mediante la API oficial de ThreatFox y se almacenan en la base de datos del proyecto, mientras que los grupos de ransomware activos y las publicaciones de víctimas se recopilan desde Ransomware.live y Ransomware Look. La recolección se realiza mediante APIs o servicios dedicados para evitar el scraping directo. En el caso de IOCs de dominio, se utiliza URLScan.io para capturar una pantalla de los sitios comprometidos cuando el reporte de ThreatFox indica un nivel de confianza del 90% o superior y estado comprometido. Las publicaciones de víctimas son afirmaciones de los propios grupos y no han sido verificadas de forma independiente.",
        },
        {
            title: "Atribución y Exención",
            badge: "Aviso Legal",
            body: "Todas las marcas registradas, logotipos y contenido original pertenecen a sus respectivos dueños, y este proyecto no está afiliado a ninguna de las fuentes mencionadas. La información se presenta 'tal cual' con fines de investigación, sin garantía de exactitud en tiempo real.",
        },
    ],
};

export function DisclaimerPage() {
  const [activeTab, setActiveTab] = useState("english");

  return (
    <div className="w-full p-(--padding)">
        
        <CustomHead title={"Disclaimer"} 
            children={
                <DashboardNav
                    tabs={[
                        { value: "english", label: "English" },
                        { value: "spanish", label: "Spanish" },
                    ]}
                    value={activeTab}
                    onChange={setActiveTab}
                    className="nav-metricui"
                />
            }
        />
    
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {disclaimerData[activeTab].map((item, index) => (
            <div
              key={index}
              className="card-metricui p-5 flex flex-col justify-between space-y-3"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-medium text-sm text-(--text)">
                    {item.title}
                  </h3>
                  <span className="text-[10px] px-2 py-0.5 rounded b-(--background) text-(--text-secondary) border border-(--border)">
                    {item.badge}
                  </span>
                </div>
                <p className="text-xs text-(--text-secondary)">
                  {item.body}
                </p>
              </div>
            </div>
            ))}
        </div>
      </div>
  );
}