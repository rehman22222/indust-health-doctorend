import { mockSystemMetrics, mockDepartmentPerformance, mockActivityLogs } from '@/data/mockData';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { 
  Calendar, 
  CheckCircle, 
  TrendingDown, 
  Clock, 
  Users, 
  Star,
  Activity,
  ArrowUp,
  ArrowDown
} from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { cn } from '@/lib/utils';

const Analytics = () => {
  const metrics = mockSystemMetrics;

  // Mock chart data
  const appointmentVolumeData = [
    { date: 'Nov 12', physical: 42, online: 28 },
    { date: 'Nov 13', physical: 38, online: 32 },
    { date: 'Nov 14', physical: 45, online: 30 },
    { date: 'Nov 15', physical: 40, online: 35 },
    { date: 'Nov 16', physical: 48, online: 38 },
    { date: 'Nov 17', physical: 44, online: 36 },
    { date: 'Nov 18', physical: 52, online: 42 },
  ];

  const doctorUtilizationData = [
    { name: 'Dr. Ahmed Khan', appointments: 45, quota: 60 },
    { name: 'Dr. Fatima Hassan', appointments: 58, quota: 60 },
    { name: 'Dr. Sarah Ali', appointments: 38, quota: 54 },
    { name: 'Dr. Usman Raza', appointments: 28, quota: 36 },
  ];

  const formatTime = (timestamp: string) => {
    const now = new Date();
    const time = new Date(timestamp);
    const diff = Math.floor((now.getTime() - time.getTime()) / 1000);

    if (diff < 60) return `${diff}s ago`;
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    return `${Math.floor(diff / 86400)}d ago`;
  };

  const getPerformanceColor = (value: number, metric: 'completion' | 'noshow' | 'cancelled') => {
    if (metric === 'completion') {
      if (value >= 90) return 'text-success';
      if (value >= 70) return 'text-warning';
      return 'text-destructive';
    }
    if (value >= 10) return 'text-destructive';
    if (value >= 5) return 'text-warning';
    return 'text-success';
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Management Analytics</h1>
        <p className="text-muted-foreground mt-1">
          Real-time insights and system performance metrics
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="space-y-1">
                <p className="text-sm font-medium text-muted-foreground">Total Appointments</p>
                <p className="text-3xl font-bold">{metrics.totalAppointments}</p>
              </div>
              <div className="rounded-lg bg-primary/10 p-3">
                <Calendar className="h-6 w-6 text-primary" />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="bg-success/10 text-success">
                <ArrowUp className="h-3 w-3 mr-1" />
                +{metrics.totalAppointmentsChange}%
              </Badge>
              <span className="text-xs text-muted-foreground">vs yesterday</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="space-y-1">
                <p className="text-sm font-medium text-muted-foreground">Completed Consultations</p>
                <p className="text-3xl font-bold">{metrics.completedConsultations}</p>
              </div>
              <div className="rounded-lg bg-success/10 p-3">
                <CheckCircle className="h-6 w-6 text-success" />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="bg-success/10 text-success">
                {metrics.completionRate}%
              </Badge>
              <span className="text-xs text-muted-foreground">completion rate</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="space-y-1">
                <p className="text-sm font-medium text-muted-foreground">No-Show Rate</p>
                <p className="text-3xl font-bold">{metrics.noShowRate}%</p>
              </div>
              <div className="rounded-lg bg-warning/10 p-3">
                <TrendingDown className="h-6 w-6 text-warning" />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="bg-success/10 text-success">
                <ArrowDown className="h-3 w-3 mr-1" />
                Trending down
              </Badge>
              <span className="text-xs text-muted-foreground">last 7 days</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="space-y-1">
                <p className="text-sm font-medium text-muted-foreground">Average Wait Time</p>
                <p className="text-3xl font-bold">{metrics.averageWaitTime} min</p>
              </div>
              <div className="rounded-lg bg-secondary/10 p-3">
                <Clock className="h-6 w-6 text-secondary" />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="bg-muted text-muted-foreground">
                Target: 10 min
              </Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="space-y-1">
                <p className="text-sm font-medium text-muted-foreground">Active Doctors</p>
                <p className="text-3xl font-bold">{metrics.activeDoctors}</p>
              </div>
              <div className="rounded-lg bg-accent/10 p-3">
                <Users className="h-6 w-6 text-accent" />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="bg-success/10 text-success">
                Online
              </Badge>
              <span className="text-xs text-muted-foreground">currently available</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="space-y-1">
                <p className="text-sm font-medium text-muted-foreground">Patient Satisfaction</p>
                <div className="flex items-baseline gap-1">
                  <p className="text-3xl font-bold">{metrics.patientSatisfaction}</p>
                  <span className="text-lg text-muted-foreground">/5.0</span>
                </div>
              </div>
              <div className="rounded-lg bg-warning/10 p-3">
                <Star className="h-6 w-6 text-warning" />
              </div>
            </div>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={cn(
                    'h-4 w-4',
                    star <= Math.floor(metrics.patientSatisfaction)
                      ? 'fill-warning text-warning'
                      : 'text-muted'
                  )}
                />
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Appointment Volume (Last 7 Days)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={appointmentVolumeData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="date" className="text-xs" />
                <YAxis className="text-xs" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--card))', 
                    border: '1px solid hsl(var(--border))' 
                  }}
                />
                <Legend />
                <Line 
                  type="monotone" 
                  dataKey="physical" 
                  stroke="hsl(var(--badge-physical))" 
                  strokeWidth={2}
                  name="Physical"
                />
                <Line 
                  type="monotone" 
                  dataKey="online" 
                  stroke="hsl(var(--badge-online))" 
                  strokeWidth={2}
                  name="Online"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Doctor Utilization</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={doctorUtilizationData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="name" className="text-xs" angle={-45} textAnchor="end" height={80} />
                <YAxis className="text-xs" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--card))', 
                    border: '1px solid hsl(var(--border))' 
                  }}
                />
                <Legend />
                <Bar dataKey="appointments" fill="hsl(var(--primary))" name="Appointments" />
                <Bar dataKey="quota" fill="hsl(var(--muted))" name="Quota" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Department Performance & Activity Feed */}
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Department Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Department</TableHead>
                    <TableHead className="text-right">Booked</TableHead>
                    <TableHead className="text-right">Completed</TableHead>
                    <TableHead className="text-right">Cancelled</TableHead>
                    <TableHead className="text-right">No-Shows</TableHead>
                    <TableHead className="text-right">Avg. Duration</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockDepartmentPerformance.map((dept) => {
                    const completionRate = Math.round((dept.completed / dept.booked) * 100);
                    const noShowRate = Math.round((dept.noShows / dept.booked) * 100);
                    
                    return (
                      <TableRow key={dept.department}>
                        <TableCell className="font-medium">{dept.department}</TableCell>
                        <TableCell className="text-right">{dept.booked}</TableCell>
                        <TableCell className={cn('text-right font-semibold', getPerformanceColor(completionRate, 'completion'))}>
                          {dept.completed} ({completionRate}%)
                        </TableCell>
                        <TableCell className="text-right text-muted-foreground">{dept.cancelled}</TableCell>
                        <TableCell className={cn('text-right font-semibold', getPerformanceColor(noShowRate, 'noshow'))}>
                          {dept.noShows} ({noShowRate}%)
                        </TableCell>
                        <TableCell className="text-right">{dept.avgDuration} min</TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Real-time Activity</CardTitle>
              <Activity className="h-5 w-5 text-primary animate-pulse-soft" />
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {mockActivityLogs.map((log) => (
              <div key={log.id} className="flex gap-3 animate-slide-in">
                <div className="h-2 w-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground">{log.action}</p>
                  <p className="text-xs text-muted-foreground">{log.user} {log.details}</p>
                  <p className="text-xs text-muted-foreground mt-1">{formatTime(log.timestamp)}</p>
                </div>
              </div>
            ))}
            <div className="pt-2">
              <p className="text-xs text-center text-muted-foreground">Auto-updates every 30s</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Analytics;
