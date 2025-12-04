import { RequestCategory, RequestUrgency } from "./types";

export const CATEGORIES: RequestCategory[] = ["Education", "Medical", "Food", "Emergency", "Shelter", "Other"];
export const URGENCIES: RequestUrgency[] = ["Low", "Medium", "High", "Critical"];

export const MOCK_USER_ID = "user_123";

// Map Defaults
export const DEFAULT_CENTER = { lat: 40.7128, lng: -74.0060 }; // NYC
export const MAP_ZOOM = 13;