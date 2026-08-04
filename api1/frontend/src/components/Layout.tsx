import { Link, Outlet } from 'react-router-dom'

const Sidebar = () => {
  const navItems = [
    { path: '/admin/dashboard', label: 'Dashboard' },
    { path: '/admin/providers', label: 'Providers' },
    { path: '/admin/groups', label: 'Groups' },
    { path: '/admin/models', label: 'Models' },
    { path: '/admin/api-keys', label: 'API Keys' },
    { path: '/admin/requests', label: 'Requests' },
    { path: '/admin/settings', label: 'Settings' },
  ];

  return (
    <div className="w-64 bg-gray-900 text-white h-screen p-4">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">API RateRoute</h1>
      </div>
      <nav>
        <ul className="space-y-2">
          {navItems.map(item => (
            <li key={item.path}>
              <Link 
                to={item.path}
                className="block px-4 py-2 rounded hover:bg-gray-800"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className="mt-auto pt-4">
        <button className="w-full text-left px-4 py-2 text-sm text-gray-400 hover:text-white">
          Logout
        </button>
      </div>
    </div>
  );
};

export const Layout = () => {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1 p-6">
        <Outlet />
      </main>
    </div>
  );
};