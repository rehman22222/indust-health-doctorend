import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { MetricCard } from '@/components/dashboard/MetricCard';
import { AppointmentCard } from '@/components/appointments/AppointmentCard';
import { mockAppointments, mockDashboardMetrics } from '@/data/mockData';
import { Appointment } from '@/types';
import { 
  Calendar, 
  Video, 
  CheckCircle, 
  Clock,
  Filter,
  Search,
  CalendarDays,
  FolderOpen,
  BarChart3,
  ClockIcon
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const Dashboard = () => {
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'physical' | 'online' | 'today'>('all');
  const [appointments, setAppointments] = useState<Appointment[]>(mockAppointments);

  // Filter appointments based on user role and filters
  const userAppointments = appointments.filter(apt => {
    if (user?.role === 'doctor') {
      return apt.doctorId === user.id;
    }
    return true;
  });

  const filteredAppointments = userAppointments.filter(apt => {
    // Search filter
    if (searchQuery && !apt.patientName.toLowerCase().includes(searchQuery.toLowerCase()) 
        && !apt.appointmentNumber.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }

    // Type filter
    if (filterType === 'physical' && apt.type !== 'physical') return false;
    if (filterType === 'online' && apt.type !== 'online') return false;
    
    // Today filter
    const today = new Date().toISOString().split('T')[0];
    if (filterType === 'today' && apt.date !== today) return false;

    return true;
  });

  const handleStartAppointment = (appointment: Appointment) => {
    // Update appointment status to in-progress
    setAppointments(prev => 
      prev.map(apt => 
        apt.id === appointment.id 
          ? { ...apt, status: 'in-progress' as const }
          : apt
      )
    );
    // In real app, open consultation modal
    console.log('Starting appointment:', appointment);
  };

  const handleViewDetails = (appointment: Appointment) => {
    console.log('Viewing appointment details:', appointment);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Welcome Section */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">
          Welcome back, {user?.name?.split(' ')[1] || user?.name}
        </h1>
        <p className="text-muted-foreground mt-1">
          Here's your appointment overview for today
        </p>
      </div>

      {/* Metrics Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          title="Today's Physical Appointments"
          value={mockDashboardMetrics.todayPhysical}
          icon={Calendar}
          badge={{ text: `${mockDashboardMetrics.inProgress} In Progress`, variant: 'warning' }}
        />
        <MetricCard
          title="Today's Online Consultations"
          value={mockDashboardMetrics.todayOnline}
          icon={Video}
          badge={{ text: 'Scheduled', variant: 'default' }}
        />
        <MetricCard
          title="Completed Today"
          value={mockDashboardMetrics.completedToday}
          icon={CheckCircle}
          className="border-success/20"
        />
        <MetricCard
          title="Pending Queue"
          value={mockDashboardMetrics.pendingQueue}
          icon={Clock}
          badge={{ text: 'Waiting', variant: 'default' }}
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Appointment Queue */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-xl font-semibold">Appointment Queue</CardTitle>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="bg-primary/10 text-primary">
                    {filteredAppointments.length} Appointments
                  </Badge>
                </div>
              </div>

              {/* Search and Filters */}
              <div className="flex flex-col sm:flex-row gap-3 mt-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search by patient name or ID"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <div className="flex gap-2">
                  <Button
                    variant={filterType === 'all' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setFilterType('all')}
                  >
                    All
                  </Button>
                  <Button
                    variant={filterType === 'physical' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setFilterType('physical')}
                  >
                    Physical
                  </Button>
                  <Button
                    variant={filterType === 'online' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setFilterType('online')}
                  >
                    Online
                  </Button>
                  <Button
                    variant={filterType === 'today' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setFilterType('today')}
                  >
                    Today
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-6 pt-0">
              <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
                {filteredAppointments.length === 0 ? (
                  <div className="text-center py-12">
                    <Calendar className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                    <p className="text-muted-foreground">No appointments found</p>
                  </div>
                ) : (
                  filteredAppointments.map(appointment => (
                    <AppointmentCard
                      key={appointment.id}
                      appointment={appointment}
                      onStartAppointment={handleStartAppointment}
                      onViewDetails={handleViewDetails}
                    />
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions Panel */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="outline" className="w-full justify-start" size="lg">
                <CalendarDays className="mr-3 h-5 w-5" />
                View Schedule
              </Button>
              <Button variant="outline" className="w-full justify-start" size="lg">
                <ClockIcon className="mr-3 h-5 w-5" />
                Manage Availability
              </Button>
              <Button variant="outline" className="w-full justify-start" size="lg">
                <FolderOpen className="mr-3 h-5 w-5" />
                Patient Records
              </Button>
              <Button variant="outline" className="w-full justify-start" size="lg">
                <BarChart3 className="mr-3 h-5 w-5" />
                Analytics
              </Button>
            </CardContent>
          </Card>

          {/* Today's Summary */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Today's Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Total Appointments</span>
                <span className="text-lg font-semibold">{mockDashboardMetrics.todayPhysical + mockDashboardMetrics.todayOnline}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Completion Rate</span>
                <span className="text-lg font-semibold text-success">
                  {Math.round((mockDashboardMetrics.completedToday / (mockDashboardMetrics.todayPhysical + mockDashboardMetrics.todayOnline)) * 100)}%
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Avg. Duration</span>
                <span className="text-lg font-semibold">28 min</span>
              </div>
              <div className="pt-4 border-t">
                <div className="bg-muted rounded-lg p-3">
                  <p className="text-xs font-medium text-muted-foreground mb-1">Next Appointment</p>
                  <p className="text-sm font-semibold">11:00 AM - Ayesha Malik</p>
                  <p className="text-xs text-muted-foreground">Online Consultation</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
