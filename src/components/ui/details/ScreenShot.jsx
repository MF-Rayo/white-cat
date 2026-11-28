import { useState } from "react"
import { Badge } from "metricui"
import { CopyData } from "@/components/ui/clipboard/Clipboard"
import { ExternalLink, Server, Globe, HatGlasses,
  DatabaseSearch, Bug } from "lucide-react";

const formatText = (v = "") => v.replace(/_/g, " ").replace(/^\w/, (c) => c.toUpperCase());

const statusVariant = (code) => {
  if (code >= 500) return "danger";
  if (code >= 400) return "warning";
  if (code >= 300) return "info";
  if (code >= 200) return "success";
  return "default";
};

function Section({ icon: Icon, title, children }) {
  return (
    <section className="space-y-2">
      <h4 className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-(--text-secondary)">
        <Icon size={12} />
        {title}
      </h4>
      {children}
    </section>
  );
}

function Field({ label, children}) {
  if (children === undefined || children === null || children === "") return null;
  return (
    <div className="min-w-0">
      <dt className="text-[10px] uppercase tracking-wider opacity-90">{label}</dt>
      <dd className="truncate text-xs text-(--text)" title={String(children)}>
        {children}
      </dd>
    </div>
  );
}

function Screenshot({ src, href, title }) {
  return(
    <a href={href} target="_blank" rel="noopener noreferrer" className="block">
      <div className="group relative h-[40vh] overflow-hidden rounded-(--card-radius) border border-(--border) bg-(--background)">
        <img
          src={src}
          alt={title ? `Screenshot of ${title}` : "Page screenshot"}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-top"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-end gap-1 bg-linear-to-t from-black/80 to-transparent px-2 pb-1.5 pt-6 text-[10px] text-white/80 opacity-0 transition-opacity group-hover:opacity-100">
          Open in urlscan <ExternalLink size={10} />
        </div>
      </div>
    </a>
  )
}

export function IocDetails({ data }) {
  const {
    ioc, tags, ioc_type, threat_type, reporter, confidence_level, reference,
    screenshot, report, http_status, title, ip, asn, asn_name, server,
  } = data;

  const tagList = Array.isArray(tags) ? tags : (tags ?? "").split(",").map((t) => t.trim()).filter(Boolean);
  const hasNetwork = ip || asn || server;
  const confidence = Number(confidence_level);

  return (
    <div className={`grid gap-4 p-3 text-xs text-(--text-secondary) ${screenshot && "lg:grid-cols-2"}`}>
   
      {screenshot &&
        <div className="space-y-2 lg:col-span-1">
          <Screenshot src={screenshot} href={report} title={title} />
          {(title || http_status) && (
            <div className="flex items-start justify-between gap-2">
              {title && (
                <p className="line-clamp-2 min-w-0 text-[11px] leading-snug text-(--text)" title={title}>
                  {title}
                </p>
              )}
              {http_status && (
                <Badge variant={statusVariant(http_status)} className="shrink-0">
                  HTTP {http_status}
                </Badge>
              )}
            </div>
          )}
        </div>
      }
      
      <div className="space-y-4 lg:col-span-1">
        <Section icon={Bug} title="IOC">
          <dl className="grid grid-cols-2 gap-x-3 gap-y-2">
            <Field label={ioc_type}>{ioc}</Field>
            <Field label="Copy">
              <CopyData data={ioc}/>
            </Field>
          </dl>
        </Section>

        <Section icon={Globe} title="Threat">
          <div className="flex flex-wrap gap-x-1.5 gap-y-2 pb-2">
            {tagList.map((t) => (
              <Badge key={t} variant="danger">{t}</Badge>
            ))}
            {threat_type && <Badge variant="warning">{formatText(threat_type)}</Badge>}
            {ioc_type && <Badge variant="default">{ioc_type}</Badge>}
          </div>
        </Section>

        <Section icon={HatGlasses} title="IOC">
          <dl className="grid grid-cols-2 gap-x-3 gap-y-2">
            <Field label="Reported by">{reporter}</Field>
            <Field label="Level">{confidence}%</Field>
          </dl>
        </Section>

        {hasNetwork && (
          <Section icon={Server} title="Network">
            <dl className="grid grid-cols-2 gap-x-3 gap-y-2">
              <Field label="IP">{ip}</Field>
              <Field label="Server">{server}</Field>
              <Field label="ASN">{[asn, asn_name].filter(Boolean).join(" · ")}</Field>
            </dl>
          </Section>
        )}

        {reference && (
          <Section icon={DatabaseSearch} title="References">
            <div className="flex flex-col gap-1">
              {reference && (
                <a
                  href={reference}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={reference}
                  className="items-center gap-1.5 transition-colors hover:text-(--primary)"
                >
                  <ExternalLink size={12} className="shrink-0" />
                  <span className="wrap-break-word text-[11px]">{reference}</span>
                </a>
              )}
            </div>
          </Section>
        )}
      </div>
    </div>
  );
}