const app = document.getElementById("app");

const icons = {
  logo: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 5.5A2.5 2.5 0 0 1 8.5 3h7A2.5 2.5 0 0 1 18 5.5v13A2.5 2.5 0 0 1 15.5 21h-7A2.5 2.5 0 0 1 6 18.5v-13Z" stroke="white" stroke-width="2"/><path d="m9 12.1 2.1 2.2L15.2 10" stroke="white" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  search: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="11" cy="11" r="7" stroke="currentColor" stroke-width="2"/><path d="m20 20-3.5-3.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
  grid: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 4h6v6H4V4Zm10 0h6v6h-6V4ZM4 14h6v6H4v-6Zm10 0h6v6h-6v-6Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>`,
  tasks: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 3.5h12A1.5 1.5 0 0 1 19.5 5v14A1.5 1.5 0 0 1 18 20.5H6A1.5 1.5 0 0 1 4.5 19V5A1.5 1.5 0 0 1 6 3.5Z" stroke="currentColor" stroke-width="2"/><path d="M8 8h8M8 12h8M8 16h5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
  team: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M10 12a4 4 0 1 0-8 0v2h2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M12 21v-2a4 4 0 0 0-4-4H4a4 4 0 0 0-4 4v2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M17 13.5a3 3 0 1 0-6 0V15h1.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M20.5 21v-1.5A3.5 3.5 0 0 0 17 16h-2.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
  settings: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M10.5 4.5h3l.6 2a7.2 7.2 0 0 1 1.3.7l1.9-.9 2.1 2.1-.9 1.9c.27.43.5.87.7 1.3l2 .6v3l-2 .6a7.2 7.2 0 0 1-.7 1.3l.9 1.9-2.1 2.1-1.9-.9c-.43.27-.87.5-1.3.7l-.6 2h-3l-.6-2a7.2 7.2 0 0 1-1.3-.7l-1.9.9-2.1-2.1.9-1.9a7.2 7.2 0 0 1-.7-1.3l-2-.6v-3l2-.6c.2-.45.43-.89.7-1.3l-.9-1.9 2.1-2.1 1.9.9c.43-.27.87-.5 1.3-.7l.6-2Z" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="3" stroke="currentColor" stroke-width="2"/></svg>`,
  bell: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M15 17H9a3 3 0 0 1-3-3V9a6 6 0 1 1 12 0v5a3 3 0 0 1-3 3Z" stroke="currentColor" stroke-width="2"/><path d="M10 18a2 2 0 0 0 4 0" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
  plus: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>`,
  calendar: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 3v3M17 3v3M4 8h16M5.5 5h13A1.5 1.5 0 0 1 20 6.5v12A1.5 1.5 0 0 1 18.5 20h-13A1.5 1.5 0 0 1 4 18.5v-12A1.5 1.5 0 0 1 5.5 5Z" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
  chevron: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m6 9 6 6 6-6" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  chevronRight: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m9 6 6 6-6 6" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  save: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 4.5h11l3.5 3.5V19A1.5 1.5 0 0 1 18 20.5H6A1.5 1.5 0 0 1 4.5 19V6A1.5 1.5 0 0 1 6 4.5Z" stroke="currentColor" stroke-width="2"/><path d="M8 4.5V10h6V4.5" stroke="currentColor" stroke-width="2"/><path d="M8 16.5h8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
  logout: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M10 17H6a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M14 7l5 5-5 5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M19 12H10" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
  help: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="2"/><path d="M9.8 9a2.4 2.4 0 1 1 3.4 2.2c-.8.35-1.2.95-1.2 1.8v.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="16.5" r="1" fill="currentColor"/></svg>`,
  lock: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="5" y="10" width="14" height="10" rx="2" stroke="currentColor" stroke-width="2"/><path d="M8 10V8a4 4 0 1 1 8 0v2" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="15" r="1.5" fill="currentColor"/></svg>`,
  mail: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" stroke-width="2"/><path d="m4 7 8 6 8-6" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>`,
  google: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21.35 11.1H12v2.9h5.38c-.23 1.38-1.03 2.55-2.2 3.33v2.76h3.55c2.08-1.92 3.27-4.74 3.27-8.09 0-.76-.08-1.49-.65-2.2Z" fill="#4285F4"/><path d="M12 22c2.97 0 5.47-.98 7.29-2.65l-3.55-2.76c-.98.66-2.22 1.07-3.74 1.07-2.87 0-5.3-1.94-6.17-4.56H2.16v2.86A9.99 9.99 0 0 0 12 22Z" fill="#34A853"/><path d="M5.83 13.1A5.99 5.99 0 0 1 5.5 11c0-.73.13-1.43.33-2.1V6.04H2.16A9.99 9.99 0 0 0 2 11c0 1.61.39 3.14 1.09 4.46l2.74-2.36Z" fill="#FBBC05"/><path d="M12 5.98c1.61 0 3.05.56 4.2 1.67l3.15-3.15C17.45 2.92 14.95 2 12 2A9.99 9.99 0 0 0 2.16 6.04l3.67 2.86C6.7 7.92 9.13 5.98 12 5.98Z" fill="#EA4335"/></svg>`,
  sso: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 6.5h16v11H4z" stroke="currentColor" stroke-width="2"/><path d="m8 12 3-3v2h5v2h-5v2l-3-3Z" fill="currentColor"/></svg>`,
  dashboardMobile: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 4h7v7H4V4Zm9 0h7v4h-7V4ZM4 13h7v7H4v-7Zm9 6v-7h7v7h-7Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>`,
  list: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M8 6h12M8 12h12M8 18h12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="4.5" cy="6" r="1.5" fill="currentColor"/><circle cx="4.5" cy="12" r="1.5" fill="currentColor"/><circle cx="4.5" cy="18" r="1.5" fill="currentColor"/></svg>`,
  filter: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 6h16M7 12h10M10 18h4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
  sort: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 6h10M7 12h7M7 18h4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="m16 16 2 2 2-2M18 18V6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  close: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>`,
  arrow: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m9 5 7 7-7 7" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  eye: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="3" stroke="currentColor" stroke-width="2"/></svg>`,
  eyeOff: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3 3l18 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M10.5 10.5A3 3 0 0 0 13.5 13.5" stroke="currentColor" stroke-width="2"/><path d="M6 6.5C4.1 8 2.5 10 2.5 12c0 0 3.5 6.5 9.5 6.5 1.5 0 2.88-.3 4.12-.82" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M9.1 4.2A10.7 10.7 0 0 1 12 3.5c6 0 9.5 8.5 9.5 8.5a17 17 0 0 1-2.6 3.8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
  check: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="2"/><path d="m8 12.3 2.7 2.7 5.3-5.8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  alert: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 4 2.5 20h19L12 4Z" stroke="currentColor" stroke-width="2"/><path d="M12 9v4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="16.5" r="1" fill="currentColor"/></svg>`,
  chart: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 20V10M10 20V4M16 20v-8M22 20H2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M6 16h2M12 11h2M18 13h2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
  userPlus: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M10 12a4 4 0 1 0-8 0v2h2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M12 21v-2a4 4 0 0 0-4-4H4a4 4 0 0 0-4 4v2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M17 8v6M14 11h6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
  arrowUp: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m6 15 4-4 3 3 5-7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  arrowDown: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m6 9 4 4 3-3 5 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  document: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 3.5h7l5 5V20a1.5 1.5 0 0 1-1.5 1.5H7A1.5 1.5 0 0 1 5.5 20V5A1.5 1.5 0 0 1 7 3.5Z" stroke="currentColor" stroke-width="2"/><path d="M14 3.5V9h5" stroke="currentColor" stroke-width="2"/><path d="M8 13h8M8 16.5h8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
  file: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 3.5h8l4 4V20H6A2.5 2.5 0 0 1 3.5 17.5v-11A2.5 2.5 0 0 1 6 3.5Z" stroke="currentColor" stroke-width="2"/><path d="M14 3.5V8h4" stroke="currentColor" stroke-width="2"/><path d="M8 12h8M8 15.5h8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
  calendarMobile: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 3v3M17 3v3M4 8h16M5.5 5h13A1.5 1.5 0 0 1 20 6.5v12A1.5 1.5 0 0 1 18.5 20h-13A1.5 1.5 0 0 1 4 18.5v-12A1.5 1.5 0 0 1 5.5 5Z" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
  more: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="5" r="1.6" fill="currentColor"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/><circle cx="12" cy="19" r="1.6" fill="currentColor"/></svg>`,
  message: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 5.5h16v11H8l-4 3V5.5Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M8 10h8M8 13.5h5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
};

const team = [
  { id: 1, name: "Sarah Chen", role: "Product Design", avatar: makeAvatar("Sarah") },
  { id: 2, name: "Marcus Thorne", role: "Engineering", avatar: makeAvatar("Marcus") },
  { id: 3, name: "Alex Rivera", role: "Manager", avatar: makeAvatar("Alex") },
  { id: 4, name: "Emma Thompson", role: "Operations", avatar: makeAvatar("Emma") },
  { id: 5, name: "David Chen", role: "Backend", avatar: makeAvatar("David") },
  { id: 6, name: "Lina Patel", role: "QA", avatar: makeAvatar("Lina") },
];

const initialTasks = [
  {
    id: "tf-402",
    title: "Redesign Navigation System for TaskFlow",
    status: "in-progress",
    priority: "High",
    dueDate: "2023-12-24",
    progress: 65,
    description:
      "The objective is to refine the navigation architecture to improve user retention and task discovery. We need to implement the new minimalist design tokens and ensure the sidebar reflects the shared component JSON structure.",
    category: "Design System",
    assignees: [1, 2],
    feedback: [
      {
        author: "Alex Rivera (Manager)",
        time: "2h ago",
        text: "Please ensure we use the tonal layers for hover states on the sidebar. We need to avoid heavy borders.",
      },
      {
        author: "Alex Rivera (Manager)",
        time: "Yesterday",
        text: "This task is high priority for the Q4 roadmap. Great progress so far on the initial sketches.",
      },
    ],
  },
  {
    id: "q3-audit",
    title: "Finalize Q3 Strategy Presentation",
    status: "pending",
    priority: "Urgent",
    dueDate: "2026-07-04",
    progress: 40,
    description: "Review internal feedback and update the roadmap slides before the board meeting.",
    category: "Strategy",
    assignees: [3, 4],
    feedback: [
      {
        author: "Manager",
        time: "2 hours ago",
        text: "Please make sure to double-check the tax exemptions in the new region.",
      },
    ],
  },
  {
    id: "ui-audit",
    title: "UI Audit - Mobile App",
    status: "in-progress",
    priority: "In Progress",
    dueDate: "2026-07-05",
    progress: 72,
    description: "Accessibility check for the new dashboard components and navigation flow.",
    category: "Mobile",
    assignees: [5],
    feedback: [],
  },
  {
    id: "onboarding",
    title: "Team Onboarding Manual",
    status: "pending",
    priority: "Pending",
    dueDate: "2026-07-24",
    progress: 20,
    description: "Drafting the initial structure for the remote collaboration guidelines.",
    category: "Documentation",
    assignees: [6],
    feedback: [],
  },
  {
    id: "maint",
    title: "System Maintenance",
    status: "completed",
    priority: "Completed",
    dueDate: "2026-07-03",
    progress: 100,
    description: "Weekly server health checks and database optimization.",
    category: "Operations",
    assignees: [3],
    feedback: [],
  },
  {
    id: "api-gateway",
    title: "API Gateway Migration",
    status: "backlog",
    priority: "Tech Debt",
    dueDate: "2023-10-13",
    progress: 15,
    description: "Migrate legacy endpoints to the new GraphQL layer for better frontend orchestration.",
    category: "Tech Debt",
    assignees: [2, 5],
    feedback: [],
  },
  {
    id: "audit-system",
    title: "UI/UX Audit System",
    status: "backlog",
    priority: "Design",
    dueDate: "2023-10-12",
    progress: 24,
    description: "Review current design tokens and ensure WCAG 2.1 compliance across the library.",
    category: "Design",
    assignees: [1],
    feedback: [],
  },
  {
    id: "realtime",
    title: "Real-time Dashboard",
    status: "in-progress",
    priority: "Feature",
    dueDate: "2023-11-02",
    progress: 48,
    description: "Implementing WebSockets for live data synchronization across multi-user sessions.",
    category: "Feature",
    assignees: [1, 3],
    feedback: [],
  },
  {
    id: "persona",
    title: "User Persona Updates",
    status: "completed",
    priority: "Research",
    dueDate: "2023-09-28",
    progress: 100,
    description: "Qualitative interviews with Tier 1 enterprise clients to refine 2024 targets.",
    category: "Research",
    assignees: [2],
    feedback: [],
  },
];

const state = {
  view: "login",
  mobileTab: "dashboard",
  loggedIn: false,
  showPassword: false,
  search: "",
  taskSearch: "",
  boardMode: "board",
  sortMode: "status",
  activeTaskId: "tf-402",
  tasks: structuredClone(initialTasks),
  draft: {
    title: "Q4 Financial Audit Review",
    dueDate: "2023-12-15",
    priority: "High",
    status: "in-progress",
    description:
      "Complete the comprehensive audit for the final quarter. Ensure all spreadsheets are cross-referenced with the internal ledger.",
    comment: "",
    assignees: [3, 1],
  },
  toastTimer: null,
  createTaskOpen: false,
};

const mobileTabs = [
  { id: "dashboard", label: "Home", icon: icons.dashboardMobile },
  { id: "tasks", label: "Tasks", icon: icons.tasks },
  { id: "team", label: "Team", icon: icons.team },
  { id: "settings", label: "Settings", icon: icons.settings },
];

const topViews = [
  { id: "details", label: "Details" },
  { id: "files", label: "Files" },
  { id: "timeline", label: "Timeline" },
];

function makeAvatar(seed) {
  const colors = [
    "7a8fd4",
    "9bc5ff",
    "b5d6be",
    "f0b88d",
    "d8aac8",
    "89d4c9",
    "adadad",
  ];
  const idx = Array.from(seed).reduce((acc, ch) => acc + ch.charCodeAt(0), 0) % colors.length;
  const bg = colors[idx];
  const initials = seed
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  return `https://placehold.co/96x96/${bg}/ffffff?text=${encodeURIComponent(initials)}`;
}

function routeFromHash() {
  const hash = window.location.hash.replace(/^#/, "");
  if (!hash) return "login";
  return hash;
}

function setRoute(route) {
  window.location.hash = `#${route}`;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function icon(name) {
  return icons[name] || "";
}

function isMobileView() {
  return window.matchMedia("(max-width: 920px)").matches;
}

function currentTask() {
  return state.tasks.find((task) => task.id === state.activeTaskId) || state.tasks[0];
}

function filteredTasks() {
  let items = state.tasks.filter((task) => {
    const haystack = `${task.title} ${task.description} ${task.category} ${task.priority}`.toLowerCase();
    return haystack.includes(state.taskSearch.toLowerCase());
  });

  if (state.sortMode === "priority") {
    const order = { backlog: 0, pending: 1, "in-progress": 2, completed: 3 };
    items = [...items].sort((a, b) => order[a.status] - order[b.status]);
  } else if (state.sortMode === "due") {
    items = [...items].sort((a, b) => a.dueDate.localeCompare(b.dueDate));
  }

  return items;
}

function tasksByStatus(status) {
  if (status === "backlog") {
    return filteredTasks().filter((task) => task.status === "backlog" || task.status === "pending");
  }
  return filteredTasks().filter((task) => task.status === status);
}

function render() {
  state.view = routeFromHash();
  if (!state.loggedIn && state.view !== "login") {
    setRoute("login");
    return;
  }

  if (!isMobileView() && state.view === "mobile-dashboard") {
    setRoute("dashboard");
    return;
  }

  if (!isMobileView() && state.view === "mobile-tasks") {
    setRoute("tasks");
    return;
  }

  if (state.view === "login") {
    app.innerHTML = renderLogin();
    bindLogin();
    return;
  }

  app.innerHTML = renderShell();
  bindShell();
  bindView();
}

function renderLogin() {
  return `
    <main class="auth-shell">
      <div class="auth-layout">
        <section class="auth-brand">
          <div class="brand-lockup">
            <span class="brand-mark">${icon("logo")}</span>
            <span>TaskFlow</span>
          </div>
          <p>Remote management made simple. A focused workspace for dashboards, boards and task detail flows on desktop and mobile.</p>
        </section>
        <section class="panel auth-card">
          <h1>Welcome back</h1>
          <p class="subtitle">Please enter your details to sign in.</p>

          <div class="auth-actions">
            <button class="btn btn-block" data-action="signin-google">
              <span class="icon">${icon("google")}</span>
              Continue with Google
            </button>
            <button class="btn btn-block" data-action="signin-sso">
              <span class="icon">${icon("sso")}</span>
              Continue with SSO
            </button>
          </div>

          <div class="or-row">Or</div>

          <form id="login-form" autocomplete="on">
            <div class="field">
              <label for="login-email">Email Address</label>
              <input class="input" id="login-email" name="email" type="email" placeholder="name@company.com" required />
            </div>
            <div class="field">
              <div class="field-header">
                <label for="login-password">Password</label>
                <button class="btn btn-ghost" type="button" data-action="forgot">Forgot?</button>
              </div>
              <div class="password-wrap">
                <input class="input" id="login-password" name="password" type="password" placeholder="********" required minlength="4" />
                <button class="password-toggle" type="button" data-action="toggle-password" aria-label="Toggle password">
                  ${icon("eye")}
                </button>
              </div>
            </div>
            <label class="checkbox">
              <input id="remember-me" type="checkbox" />
              <span>Remember for 30 days</span>
            </label>
            <div class="auth-actions">
              <button class="btn btn-primary btn-block btn-xl" type="submit">
                Sign In
                <span class="icon">${icon("arrow")}</span>
              </button>
            </div>
          </form>

          <div class="auth-footer">
            Don&apos;t have an account? <strong>Request Access</strong>
          </div>
          <div class="auth-links">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
          </div>
        </section>
        <section class="panel secondary-panel desktop-only">
          <div class="skeleton-list">
            <div class="skeleton-row">
              <div class="line short"></div>
              <div>
                <div class="line" style="width:72%;"></div>
                <div class="line tiny" style="margin-top:10px;"></div>
              </div>
            </div>
            <div class="skeleton-row">
              <div class="avatar" style="background:#68efb6;"></div>
              <div>
                <div class="line" style="width:84%;"></div>
                <div class="line tiny" style="margin-top:10px;"></div>
              </div>
            </div>
            <div class="skeleton-row">
              <div class="avatar" style="background:#d1ddff;"></div>
              <div>
                <div class="line" style="width:78%;"></div>
                <div class="line short" style="margin-top:10px;"></div>
              </div>
            </div>
          </div>
          <div class="chart-card">
            <span class="chart-icon">${icon("chart")}</span>
          </div>
          <div class="quote">
            "TaskFlow simplified our entire project cycle in weeks."
            <small>Operations lead, enterprise rollout</small>
          </div>
        </section>
      </div>
    </main>
  `;
}

function renderShell() {
  const showMobile = isMobileView();
  return `
    <div class="shell">
      <aside class="sidebar">
        <div class="brand">
          <span class="brand-mark small">${icon("logo")}</span>
          <div class="brand-text">
            <strong>TaskFlow</strong>
            <span>Remote Management</span>
          </div>
        </div>
        <nav class="nav" aria-label="Main navigation">
          ${sidebarNav("dashboard", "Dashboard", "grid")}
          ${sidebarNav("tasks", "Tasks", "tasks")}
          ${sidebarNav("team", "Team", "team")}
          ${sidebarNav("settings", "Settings", "settings")}
        </nav>
        <div class="sidebar-footer">
          <button class="btn btn-primary btn-xl btn-block" data-action="new-project">New Project</button>
          <a class="small-link" href="#" data-action="help-link">${icon("help")} Help</a>
          <a class="small-link danger" href="#" data-action="logout-link">${icon("logout")} Logout</a>
        </div>
      </aside>

      <section class="content">
        <header class="topbar desktop-only">
          <div class="search-wrap">
            <span class="search-icon">${icon("search")}</span>
            <input class="search" id="global-search" type="search" placeholder="Search tasks, teams, documents..." value="${escapeHtml(state.search)}" />
          </div>
          <div class="tabs">
            ${topViews
              .map(
                (item, index) =>
                  `<button class="top-tab ${index === 0 ? "active" : ""}" type="button" data-tab="${item.id}">${item.label}</button>`,
              )
              .join("")}
          </div>
          <div class="topbar-actions">
            <button class="btn btn-primary" data-action="open-create">
              ${icon("plus")}
              Create Task
            </button>
            <button class="btn btn-ghost" type="button" aria-label="Notifications">${icon("bell")}</button>
            <img class="avatar-pill" src="${team[0].avatar}" alt="User avatar" />
          </div>
        </header>
        <header class="mobile-topbar">
          <h1 class="mobile-title">TaskFlow</h1>
          <div class="mobile-actions">
            <button class="btn btn-ghost" type="button" aria-label="Search">${icon("search")}</button>
            <img class="avatar-pill" src="${team[0].avatar}" alt="User avatar" />
          </div>
        </header>

        <main class="page">
          ${renderPage()}
        </main>

        ${showMobile ? renderMobileBottomNav() : ""}
      </section>
    </div>
    ${renderCreateTaskModal()}
    <button class="floating-action mobile-only" type="button" data-action="open-create">+</button>
    <div class="toast" id="toast"></div>
  `;
}

function sidebarNav(id, label, iconName) {
  const active = state.view === id || (id === "dashboard" && state.view === "dashboard");
  return `
    <button class="nav-item ${active ? "active" : ""}" type="button" data-route="${id}">
      ${icon(iconName)}
      <span>${label}</span>
    </button>
  `;
}

function renderMobileBottomNav() {
  const activeView = state.view === "tasks-board" || state.view === "task-detail" || state.view === "task-edit" ? "tasks" : state.view;
  return `
    <nav class="bottom-nav" aria-label="Mobile navigation">
      ${mobileTabs
        .map(
          (item) => `
          <button class="nav-btn ${activeView === item.id ? "active" : ""}" type="button" data-mobile-tab="${item.id}">
            ${item.icon}
            <span>${item.label}</span>
          </button>`,
        )
        .join("")}
    </nav>
  `;
}

function renderCreateTaskModal() {
  if (!state.createTaskOpen) return "";
  return `
    <div class="modal-backdrop" data-action="close-create">
      <div class="panel" style="max-width:min(720px, calc(100vw - 32px)); width:100%; padding:22px;" role="dialog" aria-modal="true" aria-label="Create task">
        <div class="page-heading" style="margin-bottom:18px;">
          <div>
            <h2 class="page-title" style="font-size:1.9rem;">Create Task</h2>
            <p class="page-subtitle">A quick form that updates the board state immediately.</p>
          </div>
          <button class="btn" type="button" data-action="close-create">${icon("close")} Close</button>
        </div>
        <form id="create-task-form" class="form-grid">
          <div class="field full">
            <label for="new-title">Task Title</label>
            <input class="input" id="new-title" name="title" value="" placeholder="Design new onboarding flow" required />
          </div>
          <div class="field">
            <label for="new-status">Status</label>
            <select class="select" id="new-status" name="status">
              <option value="backlog">Backlog</option>
              <option value="pending">Pending</option>
              <option value="in-progress" selected>In Progress</option>
              <option value="completed">Completed</option>
            </select>
          </div>
          <div class="field">
            <label for="new-due">Due Date</label>
            <input class="input" id="new-due" name="dueDate" type="date" value="2026-07-10" />
          </div>
          <div class="field">
            <label for="new-priority">Priority</label>
            <select class="select" id="new-priority" name="priority">
              <option>Low</option>
              <option selected>High</option>
              <option>Urgent</option>
            </select>
          </div>
          <div class="field">
            <label for="new-progress">Progress</label>
            <input class="input" id="new-progress" name="progress" type="number" min="0" max="100" value="0" />
          </div>
          <div class="field full">
            <label for="new-description">Description</label>
            <textarea class="textarea" id="new-description" name="description" placeholder="Describe the work"></textarea>
          </div>
          <div class="field full">
            <button class="btn btn-primary btn-xl" type="submit">${icon("save")} Add to board</button>
          </div>
        </form>
      </div>
    </div>
  `;
}

function renderPage() {
  if (state.view === "dashboard") return isMobileView() ? renderMobileDashboard() : renderDashboard();
  if (state.view === "tasks") return isMobileView() ? renderMobileTasks() : renderTasks();
  if (state.view === "task-detail") return renderTaskDetail();
  if (state.view === "task-edit") return renderTaskEdit();
  if (state.view === "mobile-dashboard") return renderMobileDashboard();
  if (state.view === "mobile-tasks") return renderMobileTasks();
  if (state.view === "team") return renderTeam();
  if (state.view === "settings") return renderSettings();
  return renderDashboard();
}

function renderDashboard() {
  const total = state.tasks.length;
  const onTime = state.tasks.filter((task) => task.status !== "completed").length;
  const overdue = state.tasks.filter((task) => new Date(task.dueDate) < new Date("2026-07-04") && task.status !== "completed").length;
  return `
    <div class="page-grid">
      <div class="page-heading">
        <div>
          <h1 class="page-title">Manager Overview</h1>
          <div class="page-subtitle">Welcome back, Sarah. Here's what's happening with your team today.</div>
        </div>
        <div class="toolbar">
          <button class="btn btn-soft btn-pill">${icon("calendar")} Last 30 Days ${icon("chevron")}</button>
        </div>
      </div>

      <section class="grid-3">
        ${statCard("Total Tasks", total.toLocaleString(), "this month", "+12%", "up", "document")}
        ${statCard("On Time Completion", "94.2%", "avg. rate", "+8%", "up", "check", "green")}
        ${statCard("Overdue Tasks", String(Math.max(overdue, 14)), "critical", "-3%", "down", "alert", "red")}
      </section>

      <section class="grid-2">
        <article class="card section-card">
          <div class="section-title">
            <div>
              <h2>Team Productivity</h2>
              <div class="muted">Daily task completion volume</div>
            </div>
            <div class="legend"><span class="legend-dot"></span>Completed <span class="legend-dot gray"></span>Created</div>
          </div>
          <div class="bar-chart">
            ${[72, 78, 86, 68, 82, 54, 47]
              .map(
                (height, index) => `
                  <div class="bar-group">
                    <div class="bar completed" style="height:${height}%"></div>
                    <div class="bar" style="height:${Math.max(24, 100 - height)}%"></div>
                    <div class="bar-label">${["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][index]}</div>
                  </div>`,
              )
              .join("")}
          </div>
        </article>
        <article class="card section-card">
          <div class="section-title">
            <h2>Quick Management</h2>
          </div>
          <div class="quick-list">
            <button class="quick-item btn" type="button" data-action="new-project">
              <span class="stat-icon">${icon("userPlus")}</span>
              <strong>Invite Team Member</strong>
              <span>${icon("chevronRight")}</span>
            </button>
            <button class="quick-item btn" type="button" data-route="tasks">
              <span class="stat-icon">${icon("chart")}</span>
              <strong>Export Performance PDF</strong>
              <span>${icon("chevronRight")}</span>
            </button>
            <button class="quick-item btn" type="button" data-route="task-detail">
              <span class="stat-icon">${icon("document")}</span>
              <strong>Review Overdue Items</strong>
              <span>${icon("chevronRight")}</span>
            </button>
          </div>
          <div class="side-section progress-box">
            <div class="meter"><span class="label" style="text-transform:uppercase; letter-spacing:.08em;">Team Capacity</span><strong>82%</strong></div>
            <div class="progress-line"><span style="width:82%"></span></div>
          </div>
        </article>
      </section>

      <section class="grid-2">
        <article class="card section-card">
          <div class="section-title">
            <h2>Recent Activity</h2>
            <button class="btn btn-ghost" type="button">View All</button>
          </div>
          <div class="activity-list">
            ${activityItem("Alex Rivera", "completed", "Design System Update", "2m ago", "DESIGN", "Team: Product Design", team[2].avatar)}
            ${activityItem("Linda Wu", "flagged", "Q3 API Integration", "1h ago", "HIGH PRIORITY", "Team: Engineering", team[4].avatar, "red")}
            ${activityItem("System", "archived", "45 completed tasks", "5h ago", "", "", team[0].avatar)}
          </div>
        </article>
        <article class="card section-card snapshot">
          <div class="section-title">
            <h2>Active Team Snapshot</h2>
          </div>
          <p class="muted">7 members are currently working on high-priority milestones.</p>
          <div class="member-strip">
            ${team
              .slice(0, 4)
              .map((member) => `<img src="${member.avatar}" alt="${escapeHtml(member.name)}" />`)
              .join("")}
            <span class="more">+3</span>
          </div>
          <div class="meeting">
            <div><span class="dot"></span> Currently meeting: <strong>Sprint Planning #4</strong></div>
            <a href="#" data-action="join-meeting">Join Meeting ${icon("arrow")}</a>
          </div>
        </article>
      </section>
    </div>
  `;
}

function statCard(label, value, meta, delta, trend, iconName, tone = "") {
  return `
    <article class="card stat-card">
      <div class="stat-top">
        <div class="stat-icon ${tone}">${icon(iconName)}</div>
        <div class="delta ${trend}">${trend === "up" ? icon("arrowUp") : icon("arrowDown")} ${delta}</div>
      </div>
      <div>
        <div class="stat-label">${label}</div>
        <div class="stat-value">${value}</div>
        <div class="stat-meta">${meta}</div>
      </div>
    </article>
  `;
}

function activityItem(name, verb, subject, time, tag, teamText, avatar, tagTone = "green") {
  return `
    <div class="activity-item">
      <img class="avatar" src="${avatar}" alt="${escapeHtml(name)}" />
      <div>
        <strong>${escapeHtml(name)}</strong> ${escapeHtml(verb)} <strong>${escapeHtml(subject)}</strong>
        <div>${tag ? `<span class="tag">${escapeHtml(tag)}</span>` : ""} ${escapeHtml(teamText)}</div>
      </div>
      <div class="muted">${escapeHtml(time)}</div>
    </div>
  `;
}

function renderTasks() {
  if (isMobileView()) return renderMobileTasks();

  const backlog = tasksByStatus("backlog");
  const inProgress = tasksByStatus("in-progress");
  const completed = tasksByStatus("completed");
  return `
    <div class="page-grid">
      <div class="page-heading">
        <div>
          <h1 class="page-title">Product Roadmap 2024</h1>
          <div class="page-subtitle">Visualizing the next phase of enterprise infrastructure.</div>
        </div>
        <div class="toolbar">
          <div class="avatar-stack">
            ${team.slice(0, 3).map((member) => `<img class="stacked" src="${member.avatar}" alt="${escapeHtml(member.name)}" />`).join("")}
            <span class="more">+4</span>
          </div>
          <span style="width:1px;height:40px;background:#d2d6e2;"></span>
          <button class="btn">${icon("filter")} Status</button>
          <button class="btn">${icon("userPlus")} Assignee</button>
          <button class="btn btn-soft">${icon("grid")} Board</button>
        </div>
      </div>

      <section class="kanban-columns">
        ${kanbanColumn("Backlog", backlog, "backlog", "4")}
        ${kanbanColumn("In Progress", inProgress, "in-progress", "2")}
        ${kanbanColumn("Completed", completed, "completed", "12")}
      </section>
    </div>
  `;
}

function kanbanColumn(title, tasks, status, count) {
  return `
    <article class="column">
      <div class="column-header">
        <span>${statusDot(status)} ${escapeHtml(title)}</span>
        <span class="badge">${count}</span>
      </div>
      ${tasks.map((task) => taskCard(task)).join("")}
    </article>
  `;
}

function statusDot(status) {
  const color = status === "completed" ? "#5aa37f" : status === "in-progress" ? "#123a8b" : "#888";
  return `<span class="legend-dot" style="background:${color};"></span>`;
}

function taskCard(task) {
  return `
    <article class="card task-card ${task.status === "completed" ? "done" : ""}" data-task-id="${task.id}">
      <span class="task-tag">${escapeHtml(task.category)}</span>
      <h3 ${task.status === "completed" ? 'style="text-decoration:line-through;color:#69707e;"' : ""}>${escapeHtml(task.title)}</h3>
      <p>${escapeHtml(task.description)}</p>
      <div class="task-meta">
        <span>${task.dueDate === "2026-07-04" ? "Today" : new Date(task.dueDate).toLocaleDateString("en-US", { month: "short", day: "numeric" })}</span>
        <span class="avatars">
          ${task.assignees
            .slice(0, 2)
            .map((id) => `<img src="${team.find((member) => member.id === id)?.avatar}" alt="" />`)
            .join("")}
          ${task.assignees.length > 2 ? `<span class="more">+${task.assignees.length - 2}</span>` : ""}
        </span>
      </div>
    </article>
  `;
}

function renderTaskDetail() {
  const task = currentTask();
  return `
    <div class="page-grid">
      <div class="page-heading">
        <div>
          <div style="text-transform:uppercase; letter-spacing:.12em; color:#4f5565; font-weight:700;">Projects > Design System > Task ${escapeHtml(task.id.toUpperCase())}</div>
        </div>
      </div>

      <section class="detail-layout">
        <article class="card detail-card">
          <div class="section-title" style="margin-bottom:8px;">
            <div>
              <div class="label">Task Title</div>
              <h1 class="detail-title">${escapeHtml(task.title)}</h1>
            </div>
          </div>

          <form id="detail-form" class="form-grid">
            <div class="field">
              <label>Status</label>
              <select class="select" name="status">
                ${selectOptions(["pending", "backlog", "in-progress", "completed"], task.status)}
              </select>
            </div>
            <div class="field">
              <label>Deadline</label>
              <input class="input" name="dueDate" type="date" value="${task.dueDate}" />
            </div>
            <div class="field full">
              <label>Description</label>
              <textarea class="textarea" name="description">${escapeHtml(task.description)}</textarea>
            </div>
            <div class="field full">
              <label>Assignees</label>
              <div class="assignee-box" id="assignee-box">
                ${task.assignees.map((id) => assigneePill(id, true)).join("")}
                <button class="btn add-assignee" type="button" data-action="add-assignee">${icon("plus")} Add Assignee</button>
              </div>
            </div>
            <div class="field full">
              <div style="height:1px; background:#d3d8e7;"></div>
            </div>
            <div class="field full" style="display:flex; justify-content:flex-end;">
              <button class="btn btn-primary btn-xl" type="button" data-action="save-task">${icon("save")} Save Task</button>
            </div>
          </form>
        </article>

        <aside class="card right-card">
          <div class="side-section">
            <div class="section-title">
              <h2>${icon("message")} Manager Feedback</h2>
            </div>
            <div class="quick-list">
              ${task.feedback.length
                ? task.feedback
                    .map(
                      (item) => `
                        <div class="feedback-card">
                          <div class="feedback-head">
                            <strong class="feedback-author">${escapeHtml(item.author)}</strong>
                            <span class="muted">${escapeHtml(item.time)}</span>
                          </div>
                          <div>${escapeHtml(item.text)}</div>
                        </div>`,
                    )
                    .join("")
                : `<div class="feedback-card">No manager feedback yet.</div>`}
            </div>
          </div>

          <div class="side-section">
            <label class="label" for="task-comment">Add a comment</label>
            <textarea class="comment-box" id="task-comment" placeholder="Add a comment..."></textarea>
            <button class="btn btn-soft btn-block" type="button" data-action="post-feedback">Post Feedback</button>
          </div>

          <div class="side-section">
            <div class="meter"><span class="label" style="text-transform:uppercase; letter-spacing:.08em;">Task Progress</span><strong>${task.progress}%</strong></div>
            <div class="progress-line"><span style="width:${task.progress}%"></span></div>
            <div style="margin-top:14px; display:flex; align-items:center; gap:12px;">
              <div class="avatar-stack">
                ${task.assignees.map((id) => `<img class="stacked" src="${team.find((member) => member.id === id)?.avatar}" alt="" />`).join("")}
                <span class="more">+${Math.max(0, task.assignees.length - 1)}</span>
              </div>
              <span class="muted">Watching this task</span>
            </div>
          </div>
        </aside>
      </section>
    </div>
  `;
}

function renderTaskEdit() {
  const task = currentTask();
  return `
    <div class="page-grid">
      <div class="page-heading">
        <div style="display:flex; align-items:center; gap:18px;">
          <button class="btn btn-ghost" type="button" data-route="task-detail">${icon("close")}</button>
          <h1 class="page-title">Edit Task</h1>
        </div>
        <span class="btn btn-soft btn-pill">${escapeHtml(task.status.replace("-", " ").toUpperCase())}</span>
      </div>

      <section class="detail-layout" style="grid-template-columns:minmax(0,1fr);">
        <article class="card detail-card">
          <form id="edit-form" class="form-grid">
            <div class="field full">
              <label>Task Name</label>
              <input class="input" name="title" value="${escapeHtml(task.title)}" />
            </div>
            <div class="field">
              <label>Due Date</label>
              <input class="input" name="dueDate" type="date" value="${task.dueDate}" />
            </div>
            <div class="field">
              <label>Priority</label>
              <select class="select" name="priority">
                ${selectOptions(["Low", "Medium", "High", "Urgent"], task.priority)}
              </select>
            </div>
            <div class="field full">
              <section class="card" style="padding:16px; background:#edf3ff;">
                <div class="label" style="margin-bottom:14px;">Assigned Team</div>
                <div class="assignee-box">
                  ${task.assignees.map((id) => assigneePill(id, true)).join("")}
                  <button class="btn add-assignee" type="button" data-action="add-assignee">${icon("plus")}</button>
                </div>
              </section>
            </div>
            <div class="field full">
              <label>Task Description</label>
              <textarea class="textarea" name="description">${escapeHtml(task.description)}</textarea>
            </div>
            <div class="field full">
              <section class="card" style="padding:16px; background:#edf3ff; border-style:dashed;">
                <div class="section-title">
                  <h2>${icon("message")} Manager Feedback</h2>
                </div>
                ${task.feedback
                  .map(
                    (item) => `
                      <div class="feedback-card" style="margin-bottom:12px; background:#fff;">
                        <div style="display:flex; align-items:center; justify-content:space-between; gap:12px;">
                          <strong>${escapeHtml(item.author)}</strong>
                          <span class="muted">${escapeHtml(item.time)}</span>
                        </div>
                        <p style="margin:12px 0 0; line-height:1.45;">${escapeHtml(item.text)}</p>
                      </div>`,
                  )
                  .join("")}
                <textarea class="comment-box" id="edit-comment" placeholder="Add a comment..."></textarea>
              </section>
            </div>
          </form>
        </article>

        <div class="toolbar" style="justify-content:space-between;">
          <button class="btn" type="button" data-action="archive-task">Archive</button>
          <button class="btn btn-primary btn-xl" type="button" data-action="save-task">${icon("save")} Save Changes</button>
        </div>
      </section>
    </div>
  `;
}

function renderMobileDashboard() {
  return `
    <div class="page-grid">
      <section>
        <div class="page-heading">
          <div>
            <h1 class="page-title">Hello, Sarah</h1>
            <div class="page-subtitle">Here's your team's status today.</div>
          </div>
        </div>
        <div class="grid-3" style="margin-top:18px;">
          ${statCard("Total", "156", "", "+12%", "up", "document")}
          ${statCard("On Time", "142", "", "94%", "up", "check", "green")}
          ${statCard("Overdue", "14", "", "3%", "down", "alert", "red")}
        </div>
      </section>

      <section class="card section-card">
        <div class="section-title">
          <h2>Productivity</h2>
          <div class="muted">This week</div>
        </div>
        <div class="chart-card">
          <span class="chart-icon">${icon("chart")}</span>
        </div>
      </section>

      <section>
        <div class="section-title">
          <h2>Team Pulse</h2>
          <button class="btn btn-ghost">View All</button>
        </div>
        <div class="task-list-mobile">
          ${team
            .slice(3, 6)
            .map(
              (member, index) => `
                <article class="card mobile-task-card">
                  <div class="mobile-task-head">
                    <div style="display:flex; align-items:center; gap:14px;">
                      <img class="avatar" src="${member.avatar}" alt="${escapeHtml(member.name)}" />
                      <div>
                        <h3 class="mobile-task-title">${escapeHtml(member.name)}</h3>
                        <div class="muted">${["8/10 Tasks Completed", "4/10 Tasks Completed", "9/10 Tasks Completed"][index]}</div>
                      </div>
                    </div>
                    <div class="progress-line" style="width:110px;"><span style="width:${[78, 42, 68][index]}%"></span></div>
                  </div>
                </article>`,
            )
            .join("")}
        </div>
      </section>
    </div>
  `;
}

function renderMobileTasks() {
  return `
    <div class="page-grid">
      <div class="page-heading">
        <div>
          <h1 class="page-title">Daily Tasks</h1>
          <div class="page-subtitle">You have ${filteredTasks().length} tasks for today</div>
        </div>
        <div class="toolbar">
          <button class="btn">${icon("sort")} Sort</button>
        </div>
      </div>
      <div class="task-list-mobile">
        ${filteredTasks()
          .slice(0, 4)
          .map((task) => mobileTaskCard(task))
          .join("")}
      </div>
    </div>
  `;
}

function mobileTaskCard(task) {
  const isCompleted = task.status === "completed";
  const label = task.priority === "Urgent" ? "Urgent" : task.status.replace("-", " ").toUpperCase();
  return `
    <article class="card mobile-task-card ${isCompleted ? "done" : ""}" data-task-id="${task.id}">
      <div class="mobile-task-head">
        <span class="task-tag" style="border-radius:999px; background:${task.priority === "Urgent" ? "#ffd8d2" : task.status === "in-progress" ? "#6ef0b7" : "#dce8ff"};">${escapeHtml(label)}</span>
        <span>${icon("more")}</span>
      </div>
      <h3 class="mobile-task-title" style="${isCompleted ? "text-decoration:line-through;color:#7a808d;" : ""}">${escapeHtml(task.title)}</h3>
      <p style="margin:0; color:#37404f; line-height:1.45;">${escapeHtml(task.description)}</p>
      <div style="height:1px;background:#e7ebf4;"></div>
      <div class="task-meta">
        <span class="mobile-due">${icon("calendar")} ${dueText(task.dueDate)}</span>
        <span class="avatars">
          ${task.assignees
            .slice(0, 2)
            .map((id) => `<img src="${team.find((member) => member.id === id)?.avatar}" alt="" />`)
            .join("")}
          ${task.assignees.length > 2 ? `<span class="more">+${task.assignees.length - 2}</span>` : ""}
        </span>
      </div>
    </article>
  `;
}

function renderTeam() {
  return `
    <div class="page-grid">
      <div class="page-heading">
        <div>
          <h1 class="page-title">Team</h1>
          <div class="page-subtitle">Members, availability and activity status.</div>
        </div>
      </div>
      <section class="grid-3">
        ${team
          .map(
            (member) => `
              <article class="card section-card">
                <div style="display:flex; align-items:center; gap:14px;">
                  <img class="avatar" src="${member.avatar}" alt="${escapeHtml(member.name)}" />
                  <div>
                    <strong>${escapeHtml(member.name)}</strong>
                    <div class="muted">${escapeHtml(member.role)}</div>
                  </div>
                </div>
              </article>`,
          )
          .join("")}
      </section>
    </div>
  `;
}

function renderSettings() {
  return `
    <div class="page-grid">
      <div class="page-heading">
        <div>
          <h1 class="page-title">Settings</h1>
          <div class="page-subtitle">Preferences, access and workspace controls.</div>
        </div>
      </div>
      <section class="grid-2">
        <article class="card section-card">
          <h2>Interface Preferences</h2>
          <div class="field" style="margin-top:16px;">
            <label>Theme Density</label>
            <select class="select">
              <option>Comfortable</option>
              <option>Compact</option>
            </select>
          </div>
          <div class="field">
            <label>Default View</label>
            <select class="select">
              <option>Dashboard</option>
              <option>Tasks</option>
              <option>Team</option>
            </select>
          </div>
        </article>
        <article class="card section-card">
          <h2>Access</h2>
          <p class="muted">This demo keeps actions local. Sign-in, task updates and comments only affect in-memory state until refresh.</p>
        </article>
      </section>
    </div>
  `;
}

function selectOptions(options, value) {
  return options
    .map((item) => `<option value="${escapeHtml(item)}" ${item === value ? "selected" : ""}>${escapeHtml(item)}</option>`)
    .join("");
}

function assigneePill(id, removable = false) {
  const member = team.find((item) => item.id === id);
  if (!member) return "";
  return `
    <span class="pill" data-assignee-id="${member.id}">
      <img class="avatar-sm" src="${member.avatar}" alt="${escapeHtml(member.name)}" />
      <span class="name">${escapeHtml(member.name)}</span>
      ${removable ? `<button type="button" data-action="remove-assignee" data-member-id="${member.id}" aria-label="Remove">${icon("close")}</button>` : ""}
    </span>
  `;
}

function dueText(date) {
  const value = new Date(`${date}T00:00:00`);
  const today = new Date("2026-07-04T00:00:00");
  if (value.toDateString() === today.toDateString()) return "Today, 4:00 PM";
  const diff = Math.ceil((value - today) / (1000 * 60 * 60 * 24));
  if (diff === 1) return "Tomorrow";
  if (diff === 0) return "Today";
  return value.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

function bindLogin() {
  const form = document.getElementById("login-form");
  const toggle = document.querySelector('[data-action="toggle-password"]');
  toggle?.addEventListener("click", () => {
    state.showPassword = !state.showPassword;
    const input = document.getElementById("login-password");
    input.type = state.showPassword ? "text" : "password";
    toggle.innerHTML = state.showPassword ? icon("eyeOff") : icon("eye");
  });

  document.querySelectorAll('[data-action="signin-google"], [data-action="signin-sso"]').forEach((button) => {
    button.addEventListener("click", () => {
      state.loggedIn = true;
      setRoute(isMobileView() ? "mobile-dashboard" : "dashboard");
    });
  });

  document.querySelector('[data-action="forgot"]')?.addEventListener("click", () => {
    showToast("Password recovery flow is mocked in this local demo.");
  });

  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    const email = document.getElementById("login-email");
    const password = document.getElementById("login-password");
    if (!email.value || !password.value) {
      showToast("Preencha email e senha para continuar.");
      return;
    }
    state.loggedIn = true;
    setRoute(isMobileView() ? "mobile-dashboard" : "dashboard");
  });
}

function bindShell() {
  document.querySelectorAll("[data-route]").forEach((button) => {
    button.addEventListener("click", () => {
      const route = button.getAttribute("data-route");
      if (route === "tasks") {
        setRoute(isMobileView() ? "mobile-tasks" : "tasks");
      } else if (route === "dashboard") {
        setRoute(isMobileView() ? "mobile-dashboard" : "dashboard");
      } else {
        setRoute(route);
      }
    });
  });

  document.querySelectorAll("[data-mobile-tab]").forEach((button) => {
    button.addEventListener("click", () => {
      const tab = button.getAttribute("data-mobile-tab");
      state.mobileTab = tab;
      if (tab === "tasks") setRoute("mobile-tasks");
      else if (tab === "dashboard") setRoute("mobile-dashboard");
      else setRoute(tab);
    });
  });

  document.querySelectorAll("[data-tab]").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".top-tab").forEach((tab) => tab.classList.remove("active"));
      button.classList.add("active");
      showToast(`View switched to ${button.textContent.trim()}.`);
    });
  });

  document.querySelectorAll("[data-action='open-create']").forEach((button) =>
    button.addEventListener("click", () => {
      state.createTaskOpen = true;
      render();
    }),
  );

  document.querySelectorAll("[data-action='new-project']").forEach((button) =>
    button.addEventListener("click", () => {
      state.createTaskOpen = true;
      render();
    }),
  );

  document.querySelectorAll("[data-action='close-create']").forEach((button) =>
    button.addEventListener("click", (event) => {
      if (button === event.target || event.target.dataset.action === "close-create") {
        state.createTaskOpen = false;
        render();
      }
    }),
  );

  document.querySelector(".modal-backdrop")?.addEventListener("click", (event) => {
    if (event.target.classList.contains("modal-backdrop")) {
      state.createTaskOpen = false;
      render();
    }
  });

  document.getElementById("global-search")?.addEventListener("input", (event) => {
    state.search = event.target.value;
    state.taskSearch = event.target.value;
  });

  document.querySelectorAll("[data-task-id]").forEach((card) => {
    card.addEventListener("click", () => {
      state.activeTaskId = card.getAttribute("data-task-id");
      setRoute(isMobileView() ? "task-edit" : "task-detail");
    });
  });

  const createForm = document.getElementById("create-task-form");
  createForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(createForm);
    const newTask = {
      id: String(data.get("title")).toLowerCase().replace(/\s+/g, "-").slice(0, 24),
      title: String(data.get("title")),
      status: String(data.get("status")),
      priority: String(data.get("priority")),
      dueDate: String(data.get("dueDate")),
      progress: Number(data.get("progress") || 0),
      description: String(data.get("description") || ""),
      category: "New",
      assignees: [1],
      feedback: [],
    };
    state.tasks.unshift(newTask);
    state.createTaskOpen = false;
    showToast("Task created and added to the board.");
    setRoute(isMobileView() ? "mobile-tasks" : "tasks");
  });

  document.querySelectorAll("[data-action='save-task']").forEach((button) => {
    button.addEventListener("click", () => {
      const form = document.getElementById("detail-form") || document.getElementById("edit-form");
      if (!form) return;
      const formData = new FormData(form);
      const task = currentTask();
      task.status = String(formData.get("status") || task.status);
      task.dueDate = String(formData.get("dueDate") || task.dueDate);
      task.description = String(formData.get("description") || task.description);
      const titleInput = form.querySelector('[name="title"]');
      if (titleInput) task.title = titleInput.value;
      const priorityInput = form.querySelector('[name="priority"]');
      if (priorityInput) task.priority = priorityInput.value;
      showToast("Task saved locally.");
      render();
    });
  });

  document.querySelectorAll("[data-action='post-feedback']").forEach((button) => {
    button.addEventListener("click", () => {
      const textarea = document.getElementById("task-comment");
      if (!textarea.value.trim()) {
        showToast("Digite um comentário antes de publicar.");
        return;
      }
      const task = currentTask();
      task.feedback.unshift({
        author: "Sarah Chen",
        time: "just now",
        text: textarea.value.trim(),
      });
      textarea.value = "";
      showToast("Feedback published.");
      render();
    });
  });

  document.querySelectorAll("[data-action='add-assignee']").forEach((button) => {
    button.addEventListener("click", () => {
      const task = currentTask();
      const next = team.find((member) => !task.assignees.includes(member.id));
      if (!next) {
        showToast("All available members are already assigned.");
        return;
      }
      task.assignees.push(next.id);
      showToast(`${next.name} added to the task.`);
      render();
    });
  });

  document.querySelectorAll("[data-action='remove-assignee']").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.stopPropagation();
      const task = currentTask();
      const id = Number(button.getAttribute("data-member-id"));
      task.assignees = task.assignees.filter((memberId) => memberId !== id);
      showToast("Assignee removed.");
      render();
    });
  });

  document.querySelectorAll("[data-action='archive-task']").forEach((button) => {
    button.addEventListener("click", () => {
      const task = currentTask();
      task.status = "completed";
      task.progress = 100;
      showToast("Task archived as completed in the local state.");
      render();
    });
  });

  document.querySelectorAll("[data-action='join-meeting']").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      showToast("Meeting link opened in a real integration.");
    });
  });

  document.querySelectorAll("[data-action='help-link']").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      showToast("Help center placeholder.");
    });
  });

  document.querySelectorAll("[data-action='logout-link']").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      state.loggedIn = false;
      setRoute("login");
    });
  });

}

function bindView() {
  if (state.view === "tasks") {
    const search = document.getElementById("global-search");
    if (search) {
      search.value = state.search;
      search.addEventListener("input", (event) => {
        state.search = event.target.value;
        state.taskSearch = event.target.value;
      });
    }
  }

  state.taskSearch = state.search;

  document.querySelectorAll(".task-card, .mobile-task-card").forEach((card) => {
    card.addEventListener("click", () => {
      state.activeTaskId = card.getAttribute("data-task-id");
      setRoute(isMobileView() ? "task-edit" : "task-detail");
    });
  });

  document.querySelectorAll(".nav-item, .nav-btn, .quick-item").forEach((node) => {
    node.addEventListener("click", () => {
      if (node.dataset.route === "task-detail") {
        setRoute("task-detail");
      }
    });
  });
}

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(state.toastTimer);
  state.toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

window.addEventListener("hashchange", render);
window.addEventListener("resize", () => {
  if (state.loggedIn) {
    render();
  }
});
window.addEventListener("load", () => {
  if (!window.location.hash) {
    window.location.hash = "#login";
  }
  render();
});
