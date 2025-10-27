import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useAuthStore } from '@/stores/authStore';
import { useToast } from '@/hooks/use-toast';
import { Event } from '@/lib/api';
import { Calendar, MapPin, Users, Heart, HeartOff } from 'lucide-react';
import { format } from 'date-fns';

interface EventCardProps {
  event: Event;
  isFavorite?: boolean;
  onFavoriteToggle?: (eventId: number) => void;
  onRegister?: (eventId: number) => void;
  isRegistered?: boolean;
  registeredCount?: number;
}

export function EventCard({
  event,
  isFavorite = false,
  onFavoriteToggle,
  onRegister,
  isRegistered = false,
  registeredCount = 0,
}: EventCardProps) {
  const { isAuthenticated, user } = useAuthStore();
  const { toast } = useToast();

  const availablePlaces = event.number_places - registeredCount;
  const isFull = availablePlaces <= 0;

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!isAuthenticated) {
      toast({
        title: 'Authentication required',
        description: 'Please sign in to add favorites',
      });
      return;
    }
    
    onFavoriteToggle?.(event.id);
  };

  const handleRegisterClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!isAuthenticated) {
      toast({
        title: 'Authentication required',
        description: 'Please sign in to register for events',
      });
      return;
    }
    
    if (isFull) {
      toast({
        variant: 'destructive',
        title: 'Event full',
        description: 'This event has reached maximum capacity',
      });
      return;
    }
    
    onRegister?.(event.id);
  };

  return (
    <Card className="group hover:shadow-medium transition-smooth hover:-translate-y-1 overflow-hidden">
      <Link to={`/events/${event.id}`}>
        <CardHeader className="p-0">
          <div className="aspect-video bg-gradient-accent relative overflow-hidden">
            {event.allPhoto && event.allPhoto.length > 0 ? (
              <img
                src={event.allPhoto[0].url}
                alt={event.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <Calendar className="h-12 w-12 text-accent-foreground/50" />
              </div>
            )}
            <div className="absolute top-4 left-4">
              <Badge variant="secondary" className="bg-card/90 backdrop-blur">
                {event.category.name}
              </Badge>
            </div>
            {isAuthenticated && (
              <Button
                variant="ghost"
                size="icon"
                className="absolute top-4 right-4 bg-card/90 backdrop-blur hover:bg-card"
                onClick={handleFavoriteClick}
              >
                {isFavorite ? (
                  <Heart className="h-4 w-4 fill-red-500 text-red-500" />
                ) : (
                  <HeartOff className="h-4 w-4" />
                )}
              </Button>
            )}
          </div>
        </CardHeader>

        <CardContent className="p-4">
          <h3 className="font-semibold text-lg mb-2 line-clamp-2 group-hover:text-primary transition-colors">
            {event.title}
          </h3>
          
          {event.description && (
            <p className="text-muted-foreground text-sm mb-3 line-clamp-2">
              {event.description}
            </p>
          )}

          <div className="space-y-2">
            {event.startDate && (
              <div className="flex items-center text-sm text-muted-foreground">
                <Calendar className="h-4 w-4 mr-2" />
                {format(new Date(event.startDate), 'MMM d, yyyy • h:mm a')}
              </div>
            )}
            
            {(event.city || event.location) && (
              <div className="flex items-center text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 mr-2" />
                {event.city && event.location ? `${event.location}, ${event.city}` : event.city || event.location}
              </div>
            )}
            
            <div className="flex items-center text-sm text-muted-foreground">
              <Users className="h-4 w-4 mr-2" />
              {availablePlaces} of {event.number_places} spots available
            </div>
          </div>
        </CardContent>

        <CardFooter className="p-4 pt-0">
          {isAuthenticated && user?.role !== 'ADMIN' && user?.role !== 'SUPER_ADMIN' && (
            <Button
              variant={isRegistered ? "secondary" : "accent"}
              className="w-full"
              disabled={isFull || isRegistered}
              onClick={handleRegisterClick}
            >
              {isRegistered ? 'Registered' : isFull ? 'Full' : 'Register'}
            </Button>
          )}
        </CardFooter>
      </Link>
    </Card>
  );
}