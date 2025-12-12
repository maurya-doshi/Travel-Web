export interface TravelEvent {
    id: string;
    city: string;
    title: string;
    eventDate: string; // ISO Date
    isDateFlexible: boolean;
    creatorId: string;
    requiresApproval: boolean;
    pendingRequestIds: string[];
    participantIds: string[];
}
