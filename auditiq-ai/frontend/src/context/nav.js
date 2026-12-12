import { LayoutDashboard, ClipboardList, CalendarDays, ListChecks, FileText, AlertTriangle, Wrench, ScanSearch, Bot, BookOpen, TrendingUp, Bell, Users, Settings } from "lucide-react";
const ALL = ["admin", "auditor", "auditee", "auditing_head"];
export const NAV = [
  { label: "Overview", icon: LayoutDashboard, roles: ALL },
  { label: "Audit Planning", icon: ClipboardList, roles: ["admin"] },
  { label: "Audit Schedule", icon: CalendarDays, roles: ["admin", "auditor", "auditing_head"] },
  { label: "My Audits", icon: ListChecks, roles: ["auditor"] },
  { label: "Audit Reports", icon: FileText, roles: ["admin", "auditor", "auditing_head"] },
  { label: "Non-Conformances", icon: AlertTriangle, roles: ALL },
  { label: "Corrective Actions", icon: Wrench, roles: ["auditee", "admin", "auditing_head"] },
  { label: "Evidence Verification", icon: ScanSearch, roles: ["admin", "auditing_head", "auditor"] },
  { label: "AI Assistant", icon: Bot, roles: ALL },
  { label: "Knowledge Base (RAG)", icon: BookOpen, roles: ["admin", "auditor", "auditing_head"] },
  { label: "Predictive Analytics", icon: TrendingUp, roles: ["admin", "auditing_head"] },
  { label: "Notifications", icon: Bell, roles: ALL },
  { label: "User Management", icon: Users, roles: ["admin"] },
  { label: "Settings", icon: Settings, roles: ALL },
];
