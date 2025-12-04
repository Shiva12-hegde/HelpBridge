export type UserRole = 'Seeker' | 'Volunteer' | 'Donor' | 'NGO' | 'Admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  phone?: string;
  city?: string;
  location?: { lat: number; lng: number }; // User's base location
  skills?: string[]; // For volunteers
  ngoDetails?: {
    name: string;
    regId: string;
    description: string;
  };
  trustScore?: number; // 0-100
  completedTasks?: number;
}

export type RequestCategory = 'Education' | 'Medical' | 'Food' | 'Emergency' | 'Shelter' | 'Other';
export type RequestUrgency = 'Low' | 'Medium' | 'High' | 'Critical';
export type RequestStatus = 'Open' | 'In Progress' | 'Completed' | 'Cancelled';
export type HelpType = 'Volunteer' | 'Donation' | 'Both';

export interface HelpRequest {
  id: string;
  title: string;
  description: string;
  category: RequestCategory;
  urgency: RequestUrgency;
  location: {
    address: string;
    lat: number;
    lng: number;
  };
  requiredDate: string;
  typeOfHelp: HelpType;
  status: RequestStatus;
  seekerId: string;
  seekerName: string;
  volunteerId?: string; // Assigned volunteer
  volunteerName?: string;
  createdAt: string;
  donationsReceived: number; // Amount
  donationsGoal: number; // Target amount if applicable
}

export interface Donation {
  id: string;
  donorId: string;
  donorName: string;
  requestId: string;
  requestTitle: string;
  amount: number;
  type: 'Money' | 'Food' | 'Supplies';
  date: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
}