import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Line,
} from "recharts";
import {
  BatteryCharging,
  Languages,
  Moon,
  Power,
  Server,
  ShieldCheck,
  Sun,
  FileText,
  ArrowUpRight,
  X,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const copy = {
  ar: {
    dir: "rtl",
    langButton: "English",
    themeButtonDark: "Light Mode",
    themeButtonLight: "Dark Mode",
    title: "Solar Shift AI",
    subtitle: "منصة ذكية لإدارة أحمال مراكز البيانات اعتمادًا على الطاقة المتجددة والتحليلات التنبؤية اللحظية.",
    nav1: "مركز العمليات",
    nav2: "AI Orchestration",
    nav3: "Renewable Analytics",
    datacenter: "حالة مركز البيانات",
    datacenterValue: "مستقر",
    datacenterSub: "الأداء التشغيلي يعمل ضمن النطاق الطبيعي",
    connection: "حالة الاتصال",
    connectionValue: "متصل",
    connectionSub: "الشبكة الذكية، خدمات الذكاء الاصطناعي، وعقد الحوسبة متصلة",
    health: "الحالة الصحية للنظام",
    healthValue: "مستقر",
    healthSub: "مراقبة استقرار النظام وحالة البنية التحتية التشغيلية",
    arena: "مركز توزيع الأحمال الذكي",
    arenaSub: "إعادة موازنة الأحمال الحوسبية اعتمادًا على التوليد الشمسي، الضغط التشغيلي، وتحليلات التنبؤ اللحظية.",
    tabs: [
      { id: 1, label: "الطاقة الشمسية المتاحة مقابل الاستهلاك الحالي" },
      { id: 2, label: "حرارة مركز البيانات" },
      { id: 3, label: "توقع ساعات الذروة" },
    ],
    chartSolar: "الطاقة الشمسية المتاحة حالياً",
    chartUsage: "الاستهلاك الحالي للطاقة",
    chartTemp: "حرارة الخوادم",
    chartCooling: "كفاءة التبريد",
    chartDemand: "الطلب المتوقع",
    chartRenewable: "توفر الطاقة المتجددة",
    decision: "مركز إدارة الطاقة والأحمال",
    waiting: "بانتظار أمر المشغّل",
    decisionSub: "محرك الذكاء الاصطناعي أكمل تحليل الأحمال وينتظر موافقة المشغّل قبل تطبيق التغييرات التشغيلية.",
    overviewTitle: "المؤشرات التشغيلية الذكية",
    recommendationQueue: "قائمة توصيات المشغّل",
    recommendationOneTitle: "توصية بتفعيل دعم الشبكة الكهربائية",
    recommendationOneMeta: "مبني على تنبيهات: توقع ضغط البنية التحتية + دعم الشبكة الكهربائية",
    recommendationTwoTitle: "التحول للاعتماد الكامل على الطاقة الشمسية",
    recommendationTwoMeta: "مبني على تنبيه: استعادة الاعتماد على التوليد الشمسي",
    noRecommendations: "لا توجد توصيات حرجة حالياً. النظام تحت المراقبة.",
    solarPercent: "تغطية التوليد الشمسي",
    usagePercent: "ضغط البنية التشغيلية",
    healthPercent: "موثوقية النظام",
    approveAction: "اعتماد القرار",
    briefLabel: "مراجعة قرار المشغّل",
    reportAction: "عرض التفاصيل",
    closeReport: "إغلاق التقرير",
    reportPreview: "النظام رصد تغيرًا مناخيًا قد يؤثر على التوليد الشمسي، ويقترح إجراءً تشغيليًا يحتاج اعتماد المشغّل قبل التنفيذ.",
    summaryTitle: "تفاصيل التوصية التشغيلية",
    summary1: "تحسين توزيع الأحمال حسب توفر الطاقة المتجددة.",
    summary2: "تقليل الانبعاثات عبر تحويل الأحمال إلى العقد المدعومة بالطاقة النظيفة.",
    summary3: "رصد حراري واستباقي للحفاظ على استقرار البنية التحتية.",
    fullReport: "تقوم منصة Solar Shift AI بمواءمة الطلب الحوسبي مع توفر الطاقة المتجددة بشكل مستمر. يعتمد النظام على مراقبة حية للأحمال، درجات الحرارة، وحالة الاتصال بين مصادر الطاقة والشبكات الذكية وخدمات الذكاء الاصطناعي. عند اكتمال التحليل، لا يطبق النظام التغييرات تلقائيًا؛ بل يعرض القرار للمشغّل داخل لوحة قرارات المشغّل لضمان وجود إشراف بشري قبل تنفيذ أي إجراء تشغيلي.",
    alertsTitle: "مركز التنبيهات التشغيلية",
    alertsSub: "مراقبة مباشرة لاستقرار البنية التشغيلية، ضغط المعالجة، واستجابة النظام للطاقة المتجددة.",
    highlightedReason: "التنبيهات المضيئة هي سبب التوصية المحددة.",
    live: "مباشر",
    alertItems: [
      {
        tone: "red",
        title: "حماية البيانات",
        text: "⚠️ تنبيه مناخي: رصد انخفاض شاذ ومفاجئ في قراءات الإشعاع الشمسي. يوصي النظام بتفعيل فلتر حماية البيانات وتجاهل القراءات الوهمية لضمان استقرار النظام — بانتظار اعتماد المشغّل.",
      },
      {
        tone: "yellow",
        title: "توقع ضغط البنية التحتية",
        text: "🔋 توقع تشغيلي: محرك التحليل يتوقع ارتفاعاً مؤقتاً في ضغط البنية التحتية خلال 15 دقيقة القادمة، بالتزامن مع انخفاض التوليد الشمسي وارتفاع الطلب الحوسبي.",
      },
      {
        tone: "green",
        title: "دعم الشبكة الكهربائية",
        text: "⚡ توصية تشغيلية: بناءً على التحليل التنبؤي، يوصي النظام بتفعيل دعم الشبكة الكهربائية مؤقتاً للحفاظ على استقرار التغذية وضمان استمرارية المعالجة دون انقطاع. الإجراء بانتظار اعتماد المشغّل.",
      },
      {
        tone: "blue",
        title: "استعادة الاعتماد على التوليد الشمسي",
        text: "☀️ استقرار تشغيلي: بعد تحسن الظروف المناخية، يوصي النظام بالتحول للاعتماد الكامل على التوليد الشمسي وإيقاف دعم الشبكة الكهربائية تدريجياً بعد اعتماد المشغّل.",
      },
    ],
  },
  en: {
    dir: "ltr",
    langButton: "العربية",
    themeButtonDark: "Light Mode",
    themeButtonLight: "Dark Mode",
    title: "Solar Shift AI",
    subtitle: "An intelligent platform for renewable-aware data center orchestration and predictive operational analytics.",
    nav1: "Operations Center",
    nav2: "AI Orchestration",
    nav3: "Renewable Analytics",
    datacenter: "Data Center Status",
    datacenterValue: "Stable",
    datacenterSub: "Operational performance is within normal range",
    connection: "Connection Status",
    connectionValue: "Connected",
    connectionSub: "Smart grid, AI services, and compute nodes are online",
    health: "Health Status",
    healthValue: "Stable",
    healthSub: "Monitoring operational stability and infrastructure health",
    arena: "Smart Load Distribution Center",
    arenaSub: "Real-time computational load balancing driven by solar generation, operational pressure, and predictive infrastructure analytics.",
    tabs: [
      { id: 1, label: "Available Solar Energy vs Current Usage" },
      { id: 2, label: "Data Center Temperature" },
      { id: 3, label: "Peak Hour Prediction" },
    ],
    chartSolar: "Available Solar Energy",
    chartUsage: "Current Energy Usage",
    chartTemp: "Server Temperature",
    chartCooling: "Cooling Efficiency",
    chartDemand: "Predicted Demand",
    chartRenewable: "Renewable Availability",
    decision: "Operator Decision Panel",
    waiting: "Waiting for Operator Command",
    decisionSub: "The AI orchestration engine completed workload analysis and is awaiting human approval before applying operational changes.",
    overviewTitle: "Operational Intelligence KPIs",
    recommendationQueue: "Operator Recommendation Queue",
    recommendationOneTitle: "Grid Integration Suggested",
    recommendationOneMeta: "Based on alerts: Load Forecasting + Automated Grid Integration",
    recommendationTwoTitle: "Return to Solar Suggested",
    recommendationTwoMeta: "Based on alert: Autonomy — Return to Solar",
    noRecommendations: "No critical recommendations right now. System remains under monitoring.",
    solarPercent: "Solar Coverage",
    usagePercent: "Infrastructure Pressure",
    healthPercent: "System Reliability",
    approveAction: "Approve Decision",
    briefLabel: "Operator Decision Review",
    reportAction: "View Details",
    closeReport: "Close Report",
    reportPreview: "The system detected a climate-related change that may affect solar generation and is recommending an operational action that requires operator approval before execution.",
    summaryTitle: "Operational Recommendation Details",
    summary1: "Optimizes workload distribution based on renewable energy availability.",
    summary2: "Reduces emissions by shifting workloads to clean-energy-backed nodes.",
    summary3: "Monitors thermal risk proactively to maintain infrastructure stability.",
    fullReport: "Solar Shift AI continuously aligns computational demand with renewable energy availability. The system monitors live workloads, temperature behavior, and connectivity between renewable sources, smart grid systems, AI orchestration services, and compute nodes. Once analysis is complete, operational changes are not applied automatically; the recommendation is surfaced inside the Operator Decision Panel so the operator keeps final approval authority before execution.",
    alertsTitle: "Live Alerts & Activity Feed",
    alertsSub: "Real-time monitoring for data integrity, load forecasting, and renewable energy response.",
    highlightedReason: "Highlighted alerts explain the selected recommendation.",
    live: "LIVE",
    alertItems: [
      {
        tone: "red",
        title: "Data Protection",
        text: "⚠️ Climate alert: abnormal and sudden decline detected in solar irradiation readings. The system recommends activating data protection filters and ignoring anomalous readings to maintain stability — awaiting operator approval.",
      },
      {
        tone: "yellow",
        title: "Load Forecasting",
        text: "🔋 Load forecasting engine predicts a temporary solar generation deficit within the next 15 minutes alongside increased building consumption.",
      },
      {
        tone: "green",
        title: "Automated Grid Integration",
        text: "⚡ Preventive recommendation: based on predictive analysis, the system suggests temporary integration with the governmental power grid to cover the expected deficit. Action is awaiting operator approval, with a target outage duration of 0 seconds.",
      },
      {
        tone: "blue",
        title: "Autonomy — Return to Solar",
        text: "☀️ Solar return recommendation: climate disturbance cleared. The system recommends disabling governmental power draw and returning to 100% solar reliance after operator approval.",
      },
    ],
  },
};

const chartData = {
  1: [
    { time: "10:00", solar: 70, usage: 55 },
    { time: "11:00", solar: 88, usage: 60 },
    { time: "12:00", solar: 96, usage: 62 },
    { time: "13:00", solar: 110, usage: 68 },
    { time: "14:00", solar: 102, usage: 73 },
    { time: "15:00", solar: 84, usage: 76 },
  ],
  2: [
    { time: "10:00", temp: 28, cooling: 82 },
    { time: "11:00", temp: 31, cooling: 78 },
    { time: "12:00", temp: 34, cooling: 74 },
    { time: "13:00", temp: 36, cooling: 70 },
    { time: "14:00", temp: 33, cooling: 76 },
    { time: "15:00", temp: 30, cooling: 83 },
  ],
  3: [
    { time: "10:00", demand: 45, renewable: 74 },
    { time: "11:00", demand: 58, renewable: 82 },
    { time: "12:00", demand: 76, renewable: 88 },
    { time: "13:00", demand: 92, renewable: 79 },
    { time: "14:00", demand: 80, renewable: 70 },
    { time: "15:00", demand: 64, renewable: 62 },
  ],
};

const clamp = (value) => Math.max(0, Math.min(100, Math.round(value)));

const calculateOperationalKpis = () => {
  const avg = (items, key) => items.reduce((sum, item) => sum + item[key], 0) / items.length;
  const latest = (items, key) => items[items.length - 1][key];

  const avgSolar = avg(chartData[1], "solar");
  const avgUsage = avg(chartData[1], "usage");
  const latestSolar = latest(chartData[1], "solar");
  const latestUsage = latest(chartData[1], "usage");

  const avgTemp = avg(chartData[2], "temp");
  const avgCooling = avg(chartData[2], "cooling");

  const avgDemand = avg(chartData[3], "demand");
  const avgRenewable = avg(chartData[3], "renewable");
  const latestDemand = latest(chartData[3], "demand");
  const latestRenewable = latest(chartData[3], "renewable");

  const solarCoverage = clamp((avgSolar / Math.max(avgUsage, 1)) * 100);
  const infrastructurePressure = clamp(avgUsage * 0.45 + avgDemand * 0.35 + avgTemp * 0.8 - avgCooling * 0.25);
  const systemReliability = clamp(avgCooling * 0.35 + avgRenewable * 0.35 + solarCoverage * 0.2 - avgTemp * 0.15 + 18);

  const solarDropping = latestSolar < avgSolar;
  const demandRising = latestDemand > avgDemand || latestUsage > avgUsage;
  const renewableRecovery = latestRenewable > latestDemand && latestSolar > latestUsage;

  return {
    solarCoverage,
    infrastructurePressure,
    systemReliability,
    gridSupportNeeded: solarDropping && demandRising,
    returnToSolarReady: renewableRecovery && systemReliability >= 80,
  };
};

const smokeTests = [
  { name: "English chart labels exist", pass: copy.en.chartUsage === "Current Energy Usage" },
  { name: "Arabic tabs are available", pass: copy.ar.tabs.length === 3 },
  { name: "Chart tab 1 has solar and usage data", pass: chartData[1].every((point) => "solar" in point && "usage" in point) },
  { name: "English summary title has comma-safe data", pass: Boolean(copy.en.summaryTitle && copy.en.summary1) },
  { name: "Alert items are structured objects", pass: copy.en.alertItems.every((item) => item.title && item.text && item.tone) },
  { name: "Recommendation links have valid alert indexes", pass: copy.en.alertItems.length >= 4 },
  { name: "Operational KPIs are valid", pass: Object.values(calculateOperationalKpis()).every((value) => typeof value === "boolean" || (Number.isFinite(value) && value >= 0 && value <= 100)) },
];

function SmokeTestPanel() {
  return (
    <div className="hidden">
      {smokeTests.map((test) => (
        <span key={test.name} data-testid={test.name} data-pass={test.pass ? "true" : "false"}>
          {test.name}
        </span>
      ))}
    </div>
  );
}

function StatusPill({ children, tone = "blue", darkMode = true }) {
  const darkTones = {
    blue: "border-blue-400/30 bg-blue-500/10 text-blue-100",
    yellow: "border-yellow-300/40 bg-yellow-400/10 text-yellow-100",
    green: "border-emerald-400/30 bg-emerald-500/10 text-emerald-100",
    red: "border-red-400/30 bg-red-500/10 text-red-100",
  };
  const lightTones = {
    blue: "border-blue-300 bg-blue-50 text-blue-800",
    yellow: "border-amber-300 bg-amber-50 text-amber-800",
    green: "border-emerald-300 bg-emerald-50 text-emerald-800",
    red: "border-red-300 bg-red-50 text-red-800",
  };
  const classes = darkMode ? darkTones[tone] : lightTones[tone];
  return <span className={`rounded-full border px-3 py-1 text-xs font-semibold ${classes}`}>{children}</span>;
}

function MetricCard({ icon: Icon, title, value, sub, tone = "blue", darkMode = true }) {
  const cardClass = darkMode
    ? "border-white/10 bg-slate-950/70 text-white shadow-2xl"
    : "border-slate-300 bg-white text-slate-950 shadow-lg";
  const labelClass = darkMode ? "text-sm text-slate-400" : "text-sm font-semibold text-slate-700";
  const subClass = darkMode ? "mt-1 text-xs leading-5 text-slate-400" : "mt-1 text-xs leading-5 text-slate-700";
  const iconClass = darkMode ? "rounded-2xl bg-white/5 p-3" : "rounded-2xl bg-slate-100 p-3";
  const iconColor = {
    blue: darkMode ? "text-blue-100" : "text-blue-800",
    yellow: darkMode ? "text-yellow-100" : "text-amber-800",
    green: darkMode ? "text-emerald-100" : "text-emerald-800",
    red: darkMode ? "text-red-100" : "text-red-800",
  }[tone];

  return (
    <Card className={cardClass}>
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className={labelClass}>{title}</p>
            <p className="mt-2 text-2xl font-black tracking-tight">{value}</p>
            <p className={subClass}>{sub}</p>
          </div>
          <div className={iconClass}>
            <Icon className={`h-5 w-5 ${iconColor}`} />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function SolarShiftAIDashboard() {
  const [language, setLanguage] = useState("ar");
  const [darkMode, setDarkMode] = useState(true);
  const [selectedTab, setSelectedTab] = useState(1);
  const [showReport, setShowReport] = useState(false);
  const [highlightedAlerts, setHighlightedAlerts] = useState([]);
  const t = copy[language];

  const operationalKpis = useMemo(() => calculateOperationalKpis(), []);

  const dynamicRatios = [
    { label: t.solarPercent, value: operationalKpis.solarCoverage, tone: "bg-amber-500" },
    { label: t.usagePercent, value: operationalKpis.infrastructurePressure, tone: "bg-blue-600" },
    { label: t.healthPercent, value: operationalKpis.systemReliability, tone: "bg-emerald-600" },
  ];

  const gridSupportNeeded = operationalKpis.gridSupportNeeded;
  const returnToSolarReady = operationalKpis.returnToSolarReady;
  const hasRecommendations = gridSupportNeeded || returnToSolarReady;

  const panelClass = darkMode
    ? "border-white/10 bg-slate-950/70 text-white"
    : "border-slate-300 bg-white text-slate-950 shadow-lg";
  const mutedText = darkMode ? "text-slate-400" : "text-slate-700";
  const softBorder = darkMode ? "border-white/10" : "border-slate-300";
  const subtlePanel = darkMode ? "bg-white/[0.03] border-white/10" : "bg-slate-50 border-slate-300";

  const dotTone = {
    red: "bg-red-500",
    yellow: "bg-amber-400",
    green: "bg-emerald-500",
    blue: "bg-blue-600",
  };

  const focusAlerts = (indexes) => {
    setHighlightedAlerts(indexes);
    window.setTimeout(() => {
      const element = document.getElementById("live-alerts");
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }, 80);
  };

  const recommendationOneClass = darkMode
    ? "rounded-2xl border border-amber-300/20 bg-amber-400/10 hover:border-amber-300/60"
    : "rounded-2xl border border-amber-300 bg-amber-50 hover:border-amber-500";
  const recommendationTwoClass = darkMode
    ? "rounded-2xl border border-blue-300/20 bg-blue-400/10 hover:border-blue-300/60"
    : "rounded-2xl border border-blue-300 bg-blue-50 hover:border-blue-500";

  return (
    <div
      dir={t.dir}
      className={`${
        darkMode
          ? "bg-[radial-gradient(circle_at_top_left,#0f2a59_0,#061120_38%,#030712_100%)] text-white"
          : "bg-[#eef4fb] text-slate-950"
      } min-h-screen overflow-hidden p-4 md:p-8`}
    >
      <SmokeTestPanel />
      <div className="mx-auto max-w-7xl space-y-6">
        <header className={`flex flex-col justify-between gap-5 border-b pb-6 md:flex-row md:items-center ${softBorder}`}>
          <div>
            <div className="mb-3 flex flex-wrap gap-2">
              <StatusPill tone="blue" darkMode={darkMode}>{t.nav1}</StatusPill>
              <StatusPill tone="yellow" darkMode={darkMode}>{t.nav2}</StatusPill>
              <StatusPill tone="green" darkMode={darkMode}>{t.nav3}</StatusPill>
            </div>
            <h1 className="text-4xl font-black tracking-tight md:text-6xl">{t.title}</h1>
            <p className={`mt-3 max-w-3xl text-sm md:text-base ${darkMode ? "text-slate-300" : "text-slate-800"}`}>
              {t.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setLanguage(language === "ar" ? "en" : "ar")}
              className={darkMode ? "flex items-center gap-2 rounded-3xl border border-blue-400/30 bg-blue-500/10 px-5 py-3 font-bold text-blue-100" : "flex items-center gap-2 rounded-3xl border border-blue-300 bg-blue-50 px-5 py-3 font-bold text-blue-800"}
            >
              <Languages className="h-5 w-5" />
              {t.langButton}
            </button>

            <button
              type="button"
              onClick={() => setDarkMode(!darkMode)}
              className={darkMode ? "flex items-center gap-2 rounded-3xl border border-yellow-300/30 bg-yellow-400/10 px-5 py-3 font-bold text-yellow-100" : "flex items-center gap-2 rounded-3xl border border-amber-300 bg-amber-50 px-5 py-3 font-bold text-amber-800"}
            >
              {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              {darkMode ? t.themeButtonDark : t.themeButtonLight}
            </button>
          </div>
        </header>

        <section className="grid gap-5 md:grid-cols-3">
          <MetricCard icon={Server} title={t.datacenter} value={t.datacenterValue} sub={t.datacenterSub} tone="blue" darkMode={darkMode} />
          <MetricCard icon={ShieldCheck} title={t.connection} value={t.connectionValue} sub={t.connectionSub} tone="green" darkMode={darkMode} />
          <MetricCard icon={BatteryCharging} title={t.health} value={t.healthValue} sub={t.healthSub} tone="green" darkMode={darkMode} />
        </section>

        <section className="grid gap-5 lg:grid-cols-12">
          <Card className={`${panelClass} lg:col-span-8`}>
            <CardContent className="p-5">
              <div className="mb-5 flex flex-col justify-between gap-4 md:flex-row md:items-center">
                <div>
                  <h2 className="text-2xl font-black">{t.arena}</h2>
                  <p className={`mt-2 text-sm leading-6 ${mutedText}`}>{t.arenaSub}</p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {t.tabs.map((tab) => {
                    const active = selectedTab === tab.id;
                    const className = active
                      ? "rounded-2xl border border-amber-400 bg-[#f59e0b] text-black hover:bg-amber-400"
                      : darkMode
                        ? "rounded-2xl border border-white/10 bg-white/10 text-white hover:bg-white/20"
                        : "rounded-2xl border border-slate-300 bg-white text-slate-800 hover:bg-slate-100";
                    return (
                      <Button key={tab.id} type="button" onClick={() => setSelectedTab(tab.id)} className={className}>
                        {tab.label}
                      </Button>
                    );
                  })}
                </div>
              </div>

              <div className="h-96 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData[selectedTab]}>
                    <defs>
                      <linearGradient id="yellowGlow" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.72} />
                        <stop offset="95%" stopColor="#f59e0b" stopOpacity={0.06} />
                      </linearGradient>
                      <linearGradient id="blueGlow" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#2563eb" stopOpacity={0.52} />
                        <stop offset="95%" stopColor="#2563eb" stopOpacity={0.06} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? "rgba(255,255,255,0.08)" : "rgba(15,23,42,0.12)"} />
                    <XAxis dataKey="time" stroke={darkMode ? "#94a3b8" : "#334155"} />
                    <YAxis stroke={darkMode ? "#94a3b8" : "#334155"} />
                    <Tooltip
                      contentStyle={{
                        background: darkMode ? "#020617" : "#ffffff",
                        border: darkMode ? "1px solid rgba(255,255,255,0.12)" : "1px solid #cbd5e1",
                        borderRadius: 16,
                        color: darkMode ? "white" : "#0f172a",
                      }}
                    />
                    <Legend />

                    {selectedTab === 1 && (
                      <>
                        <Area name={t.chartSolar} type="monotone" dataKey="solar" stroke="#f59e0b" fill="url(#yellowGlow)" strokeWidth={3} />
                        <Line name={t.chartUsage} type="monotone" dataKey="usage" stroke={darkMode ? "#ffffff" : "#2563eb"} strokeDasharray="6 6" strokeWidth={3} dot={false} />
                      </>
                    )}

                    {selectedTab === 2 && (
                      <>
                        <Line name={t.chartTemp} type="monotone" dataKey="temp" stroke="#ef4444" strokeWidth={4} />
                        <Area name={t.chartCooling} type="monotone" dataKey="cooling" stroke="#2563eb" fill="url(#blueGlow)" strokeWidth={3} />
                      </>
                    )}

                    {selectedTab === 3 && (
                      <>
                        <Area name={t.chartDemand} type="monotone" dataKey="demand" stroke="#ef4444" fill="#ef444433" strokeWidth={3} />
                        <Line name={t.chartRenewable} type="monotone" dataKey="renewable" stroke="#f59e0b" strokeDasharray="6 6" strokeWidth={3} dot={false} />
                      </>
                    )}
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card className={`${panelClass} lg:col-span-4`}>
            <CardContent className="flex h-full flex-col p-5">
              <div>
                <h2 className="text-2xl font-black">{t.decision}</h2>

                <div className={darkMode ? "mt-5 rounded-3xl border border-yellow-300/25 bg-yellow-400/10 p-5" : "mt-5 rounded-3xl border border-amber-300 bg-amber-50 p-5"}>
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <div>
                      <p className={darkMode ? "text-sm text-yellow-100/70" : "text-sm font-semibold text-amber-800"}>{t.overviewTitle}</p>
                      <h3 className={darkMode ? "text-xl font-black text-yellow-100" : "text-xl font-black text-slate-950"}>Live Dashboard Ratios</h3>
                    </div>
                    <motion.div
                      animate={{ scale: [1, 1.05, 1] }}
                      transition={{ repeat: Infinity, duration: 2 }}
                      className={darkMode ? "flex h-14 w-14 items-center justify-center rounded-full border border-yellow-300 bg-yellow-400/20" : "flex h-14 w-14 items-center justify-center rounded-full border border-amber-300 bg-white text-amber-700"}
                    >
                      <Power className={darkMode ? "h-7 w-7 text-yellow-200" : "h-7 w-7 text-amber-700"} />
                    </motion.div>
                  </div>

                  <div className="space-y-4">
                    {dynamicRatios.map((item) => (
                      <div key={item.label}>
                        <div className="mb-2 flex items-center justify-between text-sm">
                          <span className={darkMode ? "text-slate-300" : "font-medium text-slate-800"}>{item.label}</span>
                          <span className={darkMode ? "font-black text-white" : "font-black text-slate-950"}>{item.value}%</span>
                        </div>
                        <div className={darkMode ? "h-3 overflow-hidden rounded-full bg-white/10" : "h-3 overflow-hidden rounded-full bg-slate-200"}>
                          <div className={`${item.tone} h-full rounded-full`} style={{ width: `${item.value}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <button type="button" className="mt-5 w-full rounded-3xl bg-[#f59e0b] px-5 py-4 text-center text-lg font-black text-black shadow-lg transition hover:bg-amber-400">
                  {t.approveAction}
                </button>

                <div className={darkMode ? "mt-5 rounded-3xl border border-blue-400/20 bg-blue-500/10 p-5" : "mt-5 rounded-3xl border border-blue-300 bg-blue-50 p-5"}>
                  <p className={darkMode ? "text-sm text-blue-100/70" : "text-sm font-semibold text-blue-800"}>{t.decision}</p>
                  <p className={darkMode ? "mt-2 text-2xl font-black text-yellow-200" : "mt-2 text-2xl font-black text-slate-950"}>{t.waiting}</p>
                  <p className={darkMode ? "mt-3 text-sm leading-6 text-slate-300" : "mt-3 text-sm leading-6 text-slate-800"}>{t.decisionSub}</p>
                </div>
              </div>

              <div className={darkMode ? "mt-5 rounded-3xl border border-white/10 bg-white/[0.03] p-5" : "mt-5 rounded-3xl border border-slate-300 bg-slate-50 p-5"}>
                <p className={darkMode ? "text-sm font-bold text-slate-300" : "text-sm font-bold text-slate-800"}>{t.recommendationQueue}</p>

                <div className="mt-3 space-y-3">
                  {gridSupportNeeded && (
                    <button type="button" onClick={() => focusAlerts([1, 2])} className={`${recommendationOneClass} w-full p-4 text-start transition`}>
                      <div className="flex items-start gap-3">
                        <div className="mt-2 h-3 w-3 rounded-full bg-amber-500" />
                        <div>
                          <p className={darkMode ? "font-black text-white" : "font-black text-slate-950"}>{t.recommendationOneTitle}</p>
                          <p className={darkMode ? "mt-1 text-xs leading-5 text-slate-300" : "mt-1 text-xs leading-5 text-slate-800"}>{t.recommendationOneMeta}</p>
                        </div>
                      </div>
                    </button>
                  )}

                  {returnToSolarReady && (
                    <button type="button" onClick={() => focusAlerts([3])} className={`${recommendationTwoClass} w-full p-4 text-start transition`}>
                      <div className="flex items-start gap-3">
                        <div className="mt-2 h-3 w-3 rounded-full bg-blue-600" />
                        <div>
                          <p className={darkMode ? "font-black text-white" : "font-black text-slate-950"}>{t.recommendationTwoTitle}</p>
                          <p className={darkMode ? "mt-1 text-xs leading-5 text-slate-300" : "mt-1 text-xs leading-5 text-slate-800"}>{t.recommendationTwoMeta}</p>
                        </div>
                      </div>
                    </button>
                  )}

                  {!hasRecommendations && (
                    <div className={darkMode ? "rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-slate-300" : "rounded-2xl border border-slate-300 bg-white p-4 text-slate-700"}>
                      {t.noRecommendations}
                    </div>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowReport(true)}
                className={darkMode ? "mt-5 w-full rounded-3xl border border-blue-400/20 bg-blue-500/10 p-5 text-right transition hover:border-yellow-300/40" : "mt-5 w-full rounded-3xl border border-blue-300 bg-white p-5 text-right transition hover:border-amber-400 hover:bg-blue-50"}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <div className={darkMode ? "rounded-2xl border border-blue-300/20 bg-blue-400/10 p-3 text-blue-100" : "rounded-2xl border border-blue-300 bg-blue-50 p-3 text-blue-800"}>
                      <FileText className="h-5 w-5" />
                    </div>
                    <div>
                      <p className={darkMode ? "text-sm text-blue-100/70" : "text-sm font-semibold text-blue-800"}>{t.briefLabel}</p>
                      <h3 className="mt-1 text-lg font-black">{t.summaryTitle}</h3>
                      <p className={darkMode ? "mt-2 text-sm leading-6 text-slate-300" : "mt-2 text-sm leading-6 text-slate-800"}>{t.reportPreview}</p>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-[#f59e0b] px-3 py-2 text-sm font-black text-black">
                    <span className="inline-flex items-center gap-1">
                      {t.reportAction}
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </button>
            </CardContent>
          </Card>
        </section>

        {showReport && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-[2rem] border border-white/10 bg-slate-950 p-6 text-white shadow-2xl"
            >
              <div className="mb-6 flex items-start justify-between gap-4 border-b border-white/10 pb-5">
                <div>
                  <p className="text-sm text-blue-200">{t.briefLabel}</p>
                  <h2 className="mt-1 text-3xl font-black">{t.summaryTitle}</h2>
                </div>
                <button type="button" onClick={() => setShowReport(false)} className="rounded-2xl border border-white/10 bg-white/10 p-3 transition hover:bg-white/20">
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                <div className="rounded-3xl border border-emerald-300/20 bg-emerald-400/10 p-4">
                  <p className="text-sm text-emerald-100/70">{t.health}</p>
                  <p className="mt-2 text-2xl font-black text-emerald-100">{t.healthValue}</p>
                </div>
                <div className="rounded-3xl border border-blue-300/20 bg-blue-400/10 p-4">
                  <p className="text-sm text-blue-100/70">{t.connection}</p>
                  <p className="mt-2 text-2xl font-black text-blue-100">{t.connectionValue}</p>
                </div>
                <div className="rounded-3xl border border-yellow-300/20 bg-yellow-400/10 p-4">
                  <p className="text-sm text-yellow-100/70">{t.decision}</p>
                  <p className="mt-2 text-xl font-black text-yellow-100">{t.waiting}</p>
                </div>
              </div>

              <div className="mt-6 space-y-3 rounded-3xl border border-white/10 bg-white/[0.03] p-5">
                <p className="text-sm leading-7 text-slate-300">• {t.summary1}</p>
                <p className="text-sm leading-7 text-slate-300">• {t.summary2}</p>
                <p className="text-sm leading-7 text-slate-300">• {t.summary3}</p>
              </div>

              <div className="mt-5 rounded-3xl border border-yellow-300/20 bg-yellow-400/10 p-5 text-sm leading-8 text-slate-100">
                {t.fullReport}
              </div>
            </motion.div>
          </div>
        )}

        <section id="live-alerts">
          <Card className={darkMode ? "border-red-400/20 bg-slate-950/70 text-white" : "border-red-300 bg-white text-slate-950 shadow-lg"}>
            <CardContent className="p-5">
              <div className="mb-5 flex items-center justify-between gap-3">
                <div>
                  <h2 className="text-2xl font-black">{t.alertsTitle}</h2>
                  <p className={`mt-1 text-sm ${mutedText}`}>{t.alertsSub}</p>
                  {highlightedAlerts.length > 0 && (
                    <p className={darkMode ? "mt-2 text-sm font-bold text-yellow-200" : "mt-2 text-sm font-bold text-amber-700"}>
                      {t.highlightedReason}
                    </p>
                  )}
                </div>
                <StatusPill tone="red" darkMode={darkMode}>{t.live}</StatusPill>
              </div>

              <div className="grid gap-3 md:grid-cols-2">
                {t.alertItems.map((item, index) => {
                  const isHighlighted = highlightedAlerts.includes(index);
                  const alertClass = isHighlighted
                    ? darkMode
                      ? "border-amber-300 bg-amber-400/10 shadow-lg shadow-amber-500/20"
                      : "border-amber-500 bg-amber-50 shadow-lg shadow-amber-500/20"
                    : subtlePanel;

                  return (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className={`rounded-3xl border p-5 transition-all duration-300 ${alertClass}`}
                    >
                      <div className="flex items-start gap-4">
                        <div className={`mt-2 h-3 w-3 rounded-full ${dotTone[item.tone]}`} />
                        <div>
                          <h3 className={darkMode ? "text-lg font-black text-white" : "text-lg font-black text-slate-950"}>{item.title}</h3>
                          <p className={darkMode ? "mt-2 leading-7 text-slate-300" : "mt-2 leading-7 text-slate-800"}>{item.text}</p>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
}
