import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { EventCard } from '@/components/events/EventCard';
import { useToast } from '@/hooks/use-toast';
import { useAuthStore } from '@/stores/authStore';
import { eventsAPI, categoriesAPI, favoritesAPI, registrationsAPI } from '@/lib/api';
import { Search, Filter, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Events() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedCity, setSelectedCity] = useState('all');
  const { isAuthenticated, user } = useAuthStore();
  const { toast } = useToast();

  const isAdmin = user?.role === 'ADMIN' || user?.role === 'SUPER_ADMIN';

  // Fetch events
  const { data: events = [], isLoading: eventsLoading, refetch: refetchEvents } = useQuery({
    queryKey: ['events', selectedCategory, selectedCity],
    queryFn: () => eventsAPI.getAll({
      category: selectedCategory === 'all' ? undefined : selectedCategory,
      city: selectedCity === 'all' ? undefined : selectedCity,
    }).then(res => res.data),
  });

  // Fetch categories
  const { data: categories = [], isError: categoriesError } = useQuery({
    queryKey: ['categories'],
    queryFn: () => categoriesAPI.getAll().then(res => res.data),
    retry: 1,
    retryDelay: 1000,
  });

  // Fetch user favorites
  const { data: favorites = [], refetch: refetchFavorites } = useQuery({
    queryKey: ['favorites'],
    queryFn: () => favoritesAPI.getAll().then(res => res.data),
    enabled: isAuthenticated,
  });

  // Fetch user registrations
  const { data: registrations = [], refetch: refetchRegistrations } = useQuery({
    queryKey: ['registrations'],
    queryFn: () => registrationsAPI.getAll().then(res => res.data),
    enabled: isAuthenticated,
  });

  // Filter events based on search term - ensure events is an array
  const filteredEvents = Array.isArray(events) ? events.filter(event =>
    event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    event.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    event.city?.toLowerCase().includes(searchTerm.toLowerCase())
  ) : [];

  // Get unique cities for filter - ensure events is an array
  const cities = Array.from(new Set(
    Array.isArray(events) ? events.map(event => event.city).filter(Boolean) : []
  ));

  const handleFavoriteToggle = async (eventId: number) => {
    try {
      const existingFavorite = favorites.find(fav => fav.event.id === eventId);
      
      if (existingFavorite) {
        await favoritesAPI.delete(existingFavorite.id);
        toast({
          title: 'Removed from favorites',
          description: 'Event removed from your favorites',
        });
      } else {
        await favoritesAPI.create(eventId);
        toast({
          title: 'Added to favorites',
          description: 'Event added to your favorites',
        });
      }
      
      refetchFavorites();
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to update favorites',
      });
    }
  };

  const handleRegister = async (eventId: number) => {
    try {
      await registrationsAPI.create(eventId);
      toast({
        title: 'Registration successful',
        description: 'You have successfully registered for the event',
      });
      refetchRegistrations();
      refetchEvents();
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Registration failed',
        description: 'Failed to register for the event',
      });
    }
  };

  return (
    <div className="container py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Discover Events</h1>
          <p className="text-muted-foreground">Find and join amazing events in your area</p>
        </div>
        
        {isAdmin && (
          <Button asChild variant="accent">
            <Link to="/admin/events/new">
              <Plus className="h-4 w-4 mr-2" />
              Create Event
            </Link>
          </Button>
        )}
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5" />
            Filter Events
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search events..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger>
                <SelectValue placeholder="All categories" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All categories</SelectItem>
                {Array.isArray(categories) && categories.map((category) => (
                  <SelectItem key={category.id} value={category.id.toString()}>
                    {category.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            
            <Select value={selectedCity} onValueChange={setSelectedCity}>
              <SelectTrigger>
                <SelectValue placeholder="All cities" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All cities</SelectItem>
                {Array.isArray(cities) && cities.map((city) => (
                  <SelectItem key={city} value={city}>
                    {city}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Events Grid */}
      {eventsLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <Card key={i} className="animate-pulse">
              <div className="aspect-video bg-muted" />
              <CardContent className="p-4 space-y-2">
                <div className="h-4 bg-muted rounded" />
                <div className="h-3 bg-muted rounded w-2/3" />
                <div className="h-3 bg-muted rounded w-1/2" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : filteredEvents.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEvents.map((event) => {
            const isFavorite = favorites.some(fav => fav.event.id === event.id);
            const isRegistered = registrations.some(reg => reg.event.id === event.id);
            const registeredCount = event.registrations?.length || 0;

            return (
              <EventCard
                key={event.id}
                event={event}
                isFavorite={isFavorite}
                onFavoriteToggle={handleFavoriteToggle}
                onRegister={handleRegister}
                isRegistered={isRegistered}
                registeredCount={registeredCount}
              />
            );
          })}
        </div>
      ) : (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <Search className="h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">No events found</h3>
            <p className="text-muted-foreground text-center max-w-md">
              Try adjusting your search criteria or check back later for new events.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}