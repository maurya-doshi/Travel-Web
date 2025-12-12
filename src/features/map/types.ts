export interface DestinationPin {
    id: string;
    city: string;
    type: 'destination' | 'hotel';
    activeVisitorCount: number;
    latitude: number;
    longitude: number;
}
