
import {
  LayoutDashboard,
  FolderKanban,
  CheckSquare,
  Users,
  Settings,
  Bell,
  Plus,
  Search,
} from "lucide-react";

const stats = [
  { title: "Total Projects", value: "12", color: "bg-blue-50" },
  { title: "Active Tasks", value: "24", color: "bg-purple-50" },
  { title: "Completed Tasks", value: "86", color: "bg-green-50" },
  { title: "Team Members", value: "08", color: "bg-orange-50" },
];

export default function Dashboard() {
  return (
    <div className="flex min-h-screen bg-slate-50">

      {/* Sidebar */}
      <aside className="hidden w-64 border-r bg-white p-6 lg:block">
        <h1 className="mb-10 text-2xl font-bold text-indigo-600">
          WorkSphere.
        </h1>

        <nav className="space-y-3">
          {[
            { name: "Overview", icon: LayoutDashboard },
            { name: "Projects", icon: FolderKanban },
            { name: "My Tasks", icon: CheckSquare },
            { name: "Team", icon: Users },
            { name: "Settings", icon: Settings },
          ].map((item, index) => {
            const Icon = item.icon;

            return (
              <a
                href="#"
                key={item.name}
                className={`flex items-center gap-3 rounded-xl p-3 text-sm font-medium ${
                  index === 0
                    ? "bg-indigo-50 text-indigo-600"
                    : "text-slate-500 hover:bg-slate-50"
                }`}
              >
                <Icon size={19} />
                {item.name}
              </a>
            );
          })}
        </nav>
      </aside>

      {/* Main content */}
      <main className="min-w-0 flex-1">

        {/* Header */}
        <header className="flex h-20 items-center justify-between border-b bg-white px-5 sm:px-8">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Dashboard
            </h2>
            <p className="text-sm text-slate-500">
              Welcome to your workspace.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <Search className="text-slate-500" />
            <Bell className="text-slate-500" />

            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-600">
              AK
            </div>
          </div>
        </header>

        {/* Dashboard body */}
        <div className="space-y-8 p-5 sm:p-8">

          <section className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">
                Welcome back! 👋
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                Here&apos;s your team&apos;s productivity overview.
              </p>
            </div>

            <button className="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white hover:bg-indigo-700">
              <Plus size={18} />
              Create Project
            </button>
          </section>

          {/* Statistics */}
          <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.title}
                className="rounded-2xl border bg-white p-6 shadow-sm"
              >
                <p className="text-sm text-slate-500">
                  {stat.title}
                </p>

                <h3 className="mt-4 text-3xl font-bold text-slate-900">
                  {stat.value}
                </h3>

                <p className="mt-2 text-xs text-emerald-600">
                  Workspace overview
                </p>
              </div>
            ))}
          </section>

          {/* Main dashboard card */}
          <section className="grid gap-6 lg:grid-cols-2">

            <div className="rounded-2xl border bg-white p-6 shadow-sm">
              <h3 className="text-lg font-bold text-slate-900">
                Active Projects
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                Your ongoing projects will appear here.
              </p>

              <div className="mt-8 space-y-6">
                {[
                  { name: "Website Redesign", progress: 75 },
                  { name: "Mobile Application", progress: 45 },
                  { name: "Marketing Campaign", progress: 90 },
                ].map((project) => (
                  <div key={project.name}>
                    <div className="mb-2 flex justify-between text-sm">
                      <span className="font-medium">
                        {project.name}
                      </span>
                      <span className="text-slate-500">
                        {project.progress}%
                      </span>
                    </div>

                    <div className="h-2 rounded-full bg-slate-100">
                      <div
                        className="h-2 rounded-full bg-indigo-600"
                        style={{ width: `${project.progress}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border bg-white p-6 shadow-sm">
              <h3 className="text-lg font-bold text-slate-900">
                Recent Activity
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                Your workspace activity.
              </p>

              <div className="mt-8 space-y-6 text-sm">
                <p>✓ Website redesign project created</p>
                <p>✓ New tasks added to the workspace</p>
                <p>✓ Team collaboration started</p>
              </div>
            </div>

          </section>
        </div>
      </main>
    </div>
  );
}
