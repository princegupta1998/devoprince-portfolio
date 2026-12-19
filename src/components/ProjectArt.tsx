"use client";

import { motion } from "motion/react";
import type { CaseStudy as Project } from "@/lib/site";

const Line = ({ w, o = 0.14, h = 6 }: { w: string; o?: number; h?: number }) => (
  <div className="rounded-full" style={{ width: w, height: h, background: `rgba(236,232,225,${o})` }} />
);

function Browser({ children, url, className = "" }: { children: React.ReactNode; url: string; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-xl border border-white/10 bg-[#141311] shadow-2xl shadow-black/50 ${className}`}>
      <div className="flex items-center gap-2 border-b border-white/5 px-3 py-2.5">
        <span className="h-2 w-2 rounded-full bg-white/15" />
        <span className="h-2 w-2 rounded-full bg-white/15" />
        <span className="h-2 w-2 rounded-full bg-white/15" />
        <span className="ml-3 truncate rounded-md bg-white/5 px-3 py-0.5 font-mono text-[10px] text-bone/40">{url}</span>
      </div>
      {children}
    </div>
  );
}

function PageFrameArt({ accent }: { accent: string }) {
  return (
    <div className="relative flex h-full items-end justify-center gap-3 p-6 md:gap-5 md:p-10">
      <Browser url="pageframe › capture" className="relative w-[62%]">
        <div className="space-y-3 p-4">
          <div className="h-20 rounded-lg md:h-28" style={{ background: `linear-gradient(135deg, ${accent}55, transparent)` }} />
          <Line w="70%" o={0.22} h={8} />
          <Line w="50%" />
          <div className="grid grid-cols-3 gap-2 pt-1">
            {[0, 1, 2].map((i) => <div key={i} className="h-10 rounded-md bg-white/5 md:h-14" />)}
          </div>
        </div>
        <motion.div
          className="absolute inset-x-0 h-12"
          style={{ background: `linear-gradient(to bottom, transparent, ${accent}40, transparent)` }}
          animate={{ top: ["0%", "85%", "0%"] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
      </Browser>
      <div className="w-[22%] overflow-hidden rounded-xl border border-white/10 bg-[#141311] p-2.5 shadow-2xl">
        <div className="h-12 rounded-md md:h-20" style={{ background: `${accent}33` }} />
        <div className="mt-2 space-y-1.5"><Line w="80%" /><Line w="60%" /><Line w="70%" /></div>
      </div>
      <div className="w-[12%] overflow-hidden rounded-[10px] border border-white/10 bg-[#141311] p-1.5 shadow-2xl">
        <div className="h-10 rounded md:h-16" style={{ background: `${accent}55` }} />
        <div className="mt-1.5 space-y-1"><Line w="90%" h={4} /><Line w="60%" h={4} /></div>
      </div>
      <motion.div
        className="absolute right-6 top-6 rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-ink md:right-10 md:top-10"
        style={{ background: accent }}
        animate={{ scale: [1, 1.06, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        3 devices · captured
      </motion.div>
    </div>
  );
}

function PanelArt({ accent }: { accent: string }) {
  const bars = [40, 65, 52, 80, 58, 92, 74, 88];
  return (
    <div className="flex h-full items-center justify-center p-6 md:p-10">
      <Browser url="panel › overview" className="w-full">
        <div className="flex">
          <div className="hidden w-28 shrink-0 space-y-3 border-r border-white/5 p-4 sm:block">
            {["", "", "", "", ""].map((_, i) => (
              <div key={i} className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded" style={{ background: i === 0 ? accent : "rgba(255,255,255,.1)" }} />
                <Line w="60%" o={i === 0 ? 0.35 : 0.12} />
              </div>
            ))}
          </div>
          <div className="flex-1 space-y-4 p-4">
            <div className="grid grid-cols-3 gap-2">
              {["Revenue", "Clients", "Expenses"].map((k, i) => (
                <div key={k} className="rounded-lg bg-white/[0.04] p-3">
                  <div className="font-mono text-[9px] uppercase tracking-wider text-bone/40">{k}</div>
                  <div className="mt-1 text-sm font-semibold md:text-lg" style={{ color: i === 0 ? accent : undefined }}>
                    {["₹4.2L", "38", "₹1.1L"][i]}
                  </div>
                </div>
              ))}
            </div>
            <div className="flex h-28 items-end gap-1.5 rounded-lg bg-white/[0.03] p-3 md:h-36">
              {bars.map((b, i) => (
                <motion.div
                  key={i}
                  className="flex-1 rounded-sm"
                  style={{ background: i === bars.length - 3 ? accent : `${accent}40` }}
                  initial={{ height: "8%" }}
                  whileInView={{ height: `${b}%` }}
                  viewport={{ once: false }}
                  transition={{ duration: 1.1, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                />
              ))}
            </div>
          </div>
        </div>
      </Browser>
    </div>
  );
}

function AgencyArt({ accent }: { accent: string }) {
  return (
    <div className="flex h-full items-center justify-center p-6 md:p-10">
      <Browser url="bytevitals.com" className="w-full">
        <div className="space-y-5 p-5 md:p-7">
          <div className="flex items-center justify-between">
            <span className="h-3 w-16 rounded-full" style={{ background: accent }} />
            <div className="flex gap-2"><Line w="28px" /><Line w="28px" /><Line w="28px" /></div>
          </div>
          <div className="space-y-2">
            <div className="text-xl font-semibold leading-tight tracking-tight text-bone/90 md:text-3xl">
              Websites that <span className="serif-i" style={{ color: accent }}>grow</span> revenue.
            </div>
            <Line w="60%" />
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="rounded-lg bg-white/[0.04] p-2"
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 + i * 0.1, duration: 0.8 }}
              >
                <div className="h-10 rounded md:h-16" style={{ background: `linear-gradient(135deg, ${accent}${["55", "33", "22"][i]}, transparent)` }} />
                <div className="mt-2 space-y-1"><Line w="90%" h={4} /><Line w="60%" h={4} /></div>
              </motion.div>
            ))}
          </div>
        </div>
      </Browser>
    </div>
  );
}

function WfhArt({ accent }: { accent: string }) {
  const rows = [
    { s: "Approved", c: "#3ddc97" },
    { s: "Pending", c: "#ffc24b" },
    { s: "Approved", c: "#3ddc97" },
    { s: "Rejected", c: "#ff6b6b" },
  ];
  return (
    <div className="relative flex h-full items-center justify-center p-6 md:p-10">
      <Browser url="wfh › requests" className="w-full">
        <div className="space-y-2 p-4">
          {rows.map((r, i) => (
            <motion.div
              key={i}
              className="flex items-center gap-3 rounded-lg bg-white/[0.03] px-3 py-2.5"
              initial={{ x: -20, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ delay: i * 0.1, duration: 0.7 }}
            >
              <span className="grid h-7 w-7 place-items-center rounded-full text-[10px] font-semibold text-ink" style={{ background: i % 2 ? "#ece8e1" : accent }}>
                {["AK", "IP", "AB", "RS"][i]}
              </span>
              <div className="flex-1 space-y-1.5"><Line w="45%" o={0.25} /><Line w="70%" h={4} /></div>
              <span className="rounded-full px-2 py-0.5 font-mono text-[9px] uppercase" style={{ color: r.c, background: `${r.c}1a` }}>{r.s}</span>
            </motion.div>
          ))}
        </div>
      </Browser>
      <motion.div
        className="absolute bottom-4 right-4 flex items-center gap-2 rounded-xl border border-white/10 bg-[#1b1a18] px-3 py-2 shadow-2xl md:bottom-8 md:right-8"
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      >
        <span className="grid h-6 w-6 place-items-center rounded-md text-[11px] font-bold text-ink" style={{ background: accent }}>#</span>
        <span className="font-mono text-[10px] text-bone/70">Request approved → Slack</span>
      </motion.div>
    </div>
  );
}

export default function ProjectArt({ project }: { project: Project }) {
  const { art, accent } = project;
  return (
    <div className="relative h-full w-full overflow-hidden" aria-hidden>
      <div className="absolute inset-0" style={{ background: `radial-gradient(120% 90% at 100% 0%, ${accent}26, transparent 55%), radial-gradient(80% 80% at 0% 100%, ${accent}14, transparent 60%)` }} />
      <div className="grid-bg absolute inset-0 opacity-60" />
      <div className="relative h-full">
        {art === "pageframe" && <PageFrameArt accent={accent} />}
        {art === "panel" && <PanelArt accent={accent} />}
        {art === "agency" && <AgencyArt accent={accent} />}
        {art === "wfh" && <WfhArt accent={accent} />}
      </div>
    </div>
  );
}
