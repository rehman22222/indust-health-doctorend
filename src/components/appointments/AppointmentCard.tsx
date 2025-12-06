import { Appointment } from '@/types';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Calendar, Clock, MapPin, Video, User as UserIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface AppointmentCardProps {
  appointment: Appointment;
  onStartAppointment?: (appointment: Appointment) => void;
  onViewDetails?: (appointment: Appointment) => void;
}

export const AppointmentCard = ({ 
  appointment, 
  onStartAppointment, 
  onViewDetails 
}: AppointmentCardProps) => {
  const getStatusColor = (status: string) => {
    const colors = {
      upcoming: 'bg-muted text-muted-foreground',
      'in-progress': 'bg-warning text-warning-foreground',
      completed: 'bg-success text-success-foreground',
      cancelled: 'bg-destructive text-destructive-foreground',
      'no-show': 'bg-warning text-warning-foreground',
    };
    return colors[status as keyof typeof colors] || colors.upcoming;
  };

  const getTypeColor = (type: string) => {
    return type === 'physical' 
      ? 'bg-badge-physical text-white' 
      : 'bg-badge-online text-white';
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase();
  };

  return (
    <Card className="hover:shadow-md transition-shadow animate-fade-in">
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-start gap-3 flex-1">
            <Avatar className="h-12 w-12">
              <AvatarFallback className="bg-muted text-muted-foreground font-semibold">
                {getInitials(appointment.patientName)}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="text-sm font-semibold text-foreground truncate">
                  {appointment.patientName}
                </h3>
                <Badge variant="outline" className="text-xs">
                  {appointment.patientAge} yrs
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground mb-2">
                ID: {appointment.appointmentNumber}
              </p>
              <div className="flex flex-wrap gap-2">
                <Badge className={cn('text-xs', getTypeColor(appointment.type))}>
                  {appointment.type === 'physical' ? (
                    <><UserIcon className="h-3 w-3 mr-1" /> Physical</>
                  ) : (
                    <><Video className="h-3 w-3 mr-1" /> Online</>
                  )}
                </Badge>
                <Badge className={cn('text-xs', getStatusColor(appointment.status))}>
                  {appointment.status.replace('-', ' ').toUpperCase()}
                </Badge>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-2 mb-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <Calendar className="h-3.5 w-3.5" />
            <span>{appointment.date}</span>
            <Clock className="h-3.5 w-3.5 ml-2" />
            <span>{appointment.time}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5" />
            <span>{appointment.branch}</span>
          </div>
        </div>

        <div className="flex gap-2">
          {appointment.status === 'upcoming' && onStartAppointment && (
            <Button
              size="sm"
              className="flex-1 bg-success hover:bg-success/90 text-success-foreground"
              onClick={() => onStartAppointment(appointment)}
            >
              Start Appointment
            </Button>
          )}
          {onViewDetails && (
            <Button
              size="sm"
              variant="outline"
              className="flex-1"
              onClick={() => onViewDetails(appointment)}
            >
              View Details
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
};
