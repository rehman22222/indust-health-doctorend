import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calendar as CalendarIcon, Clock, Plus } from 'lucide-react';

const Schedule = () => {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const hours = Array.from({ length: 9 }, (_, i) => i + 9); // 9 AM to 5 PM

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">My Schedule</h1>
          <p className="text-muted-foreground mt-1">Manage your availability and appointments</p>
        </div>
        <Button className="bg-primary hover:bg-primary-hover">
          <Plus className="mr-2 h-4 w-4" />
          Set Availability
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-4">
        <Card className="lg:col-span-3">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Week View</CardTitle>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">Previous</Button>
                <Button variant="outline" size="sm">Nov 18 - Nov 24, 2024</Button>
                <Button variant="outline" size="sm">Next</Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-8 gap-2">
              <div className="col-span-1"></div>
              {days.map(day => (
                <div key={day} className="text-center font-semibold text-sm py-2">
                  {day}
                </div>
              ))}
              
              {hours.map(hour => (
                <>
                  <div key={`time-${hour}`} className="text-right text-sm text-muted-foreground py-4 pr-2">
                    {hour}:00
                  </div>
                  {days.map((day, dayIndex) => (
                    <div 
                      key={`${day}-${hour}`} 
                      className="border border-border rounded hover:bg-muted/50 cursor-pointer transition-colors p-1 min-h-[60px]"
                    >
                      {/* Example appointments */}
                      {dayIndex === 0 && hour === 10 && (
                        <div className="bg-badge-physical text-white text-xs p-2 rounded">
                          <p className="font-semibold">Ali Raza</p>
                          <p className="opacity-90">Physical</p>
                        </div>
                      )}
                      {dayIndex === 0 && hour === 11 && (
                        <div className="bg-badge-online text-white text-xs p-2 rounded">
                          <p className="font-semibold">Ayesha Malik</p>
                          <p className="opacity-90">Online</p>
                        </div>
                      )}
                      {dayIndex === 1 && hour === 14 && (
                        <div className="bg-badge-physical text-white text-xs p-2 rounded">
                          <p className="font-semibold">Mariam Noor</p>
                          <p className="opacity-90">Physical</p>
                        </div>
                      )}
                    </div>
                  ))}
                </>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Working Hours</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {days.map(day => (
                <div key={day} className="flex items-center justify-between">
                  <span className="text-sm font-medium">{day}</span>
                  <Badge variant="outline" className="text-xs">9:00 AM - 5:00 PM</Badge>
                </div>
              ))}
              <Button variant="outline" className="w-full mt-4">
                <Clock className="mr-2 h-4 w-4" />
                Edit Hours
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Quick Stats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground">This Week</p>
                <p className="text-2xl font-bold">28 Appointments</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Available Slots</p>
                <p className="text-2xl font-bold">12 Remaining</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Utilization</p>
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-primary" style={{ width: '70%' }} />
                  </div>
                  <span className="text-sm font-semibold">70%</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Schedule;
