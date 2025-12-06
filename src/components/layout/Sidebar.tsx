import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Calendar, 
  Users, 
  Clock, 
  FolderOpen, 
  BarChart3,
  Settings,
  UserCog
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import indusLogo from '@/assets/indus-logo.png';

const doctorNavItems = [
  { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  { name: 'My Schedule', path: '/schedule', icon: Calendar },
  { name: 'Patient Records', path: '/patients', icon: FolderOpen },
];

const adminNavItems = [
  { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  { name: 'User Management', path: '/users', icon: Users },
  { name: 'Analytics', path: '/analytics', icon: BarChart3 },
  { name: 'System Settings', path: '/settings', icon: Settings },
];

const managementNavItems = [
  { name: 'Analytics Dashboard', path: '/analytics', icon: BarChart3 },
  { name: 'User Management', path: '/users', icon: UserCog },
  { name: 'System Overview', path: '/dashboard', icon: LayoutDashboard },
];

export const Sidebar = () => {
  const { user } = useAuth();

  if (!user) return null;

  const navItems = 
    user.role === 'doctor' ? doctorNavItems :
    user.role === 'admin' ? adminNavItems :
    managementNavItems;

  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-64 border-r bg-card transition-transform">
      <div className="flex h-full flex-col">
        {/* Logo */}
        <div className="flex h-16 items-center border-b px-6">
          <img src={indusLogo} alt="Indus Hospital" className="h-10 w-auto" />
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 p-4 overflow-y-auto">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                }`
              }
            >
              <item.icon className="h-5 w-5" />
              {item.name}
            </NavLink>
          ))}
        </nav>

        {/* Footer Info */}
        <div className="border-t p-4">
          <div className="rounded-lg bg-muted p-3">
            <p className="text-xs font-medium text-muted-foreground">Quick Access</p>
            <p className="text-sm font-semibold text-foreground mt-1">Emergency: 1234</p>
            <p className="text-xs text-muted-foreground mt-1">Support: support@indus.hospital</p>
          </div>
        </div>
      </div>
    </aside>
  );
};
