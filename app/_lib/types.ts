import { LucideIcon } from "lucide-react";

// Generic API response type
export type ApiResponse<T, M = object> = {
  data: T;
  meta: M;
};

// Reusable types
export type ImageData = {
  url?: string;
  alt?: string;
};

export type PaginationMeta = {
  isFirstPage: boolean;
  isLastPage: boolean;
  currentPage: number;
  previousPage: number | null;
  nextPage: number | null;
  pageCount: number;
  totalCount: number;
};

// Login and registration types
export type LoginRequest = {
  email: string;
  password: string;
};

export type RegisterRequest = {
  username: string;
  email: string;
  password: string;
  venueManager: boolean;
};

export type LoginResponseData = {
  name: string;
  email: string;
  bio: string;
  avatar: ImageData;
  banner: ImageData;
  accessToken: string;
  venueManager: boolean;
};

export type LoginResponse = ApiResponse<LoginResponseData>;

// Profile types
export type ProfileCountData = {
  venues: number;
  bookings: number;
};

export type ProfileResponseData = {
  name: string;
  email: string;
  bio: string;
  avatar: ImageData;
  banner: ImageData;
  venueManager: boolean;
  _count: ProfileCountData;
};

export type ProfileResponse = ApiResponse<ProfileResponseData>;

// Update profile types
export type UpdateProfileRequest = {
  bio?: string;
  avatar?: ImageData;
  banner?: ImageData;
  venueManager?: boolean;
};

export type UpdateProfileResponseData = {
  name: string;
  email: string;
  bio: string;
  avatar: ImageData;
  banner: ImageData;
  venueManager: boolean;
};

export type UpdateProfileResponse = ApiResponse<UpdateProfileResponseData>;

// Navigation types
export type NavLink = {
  label: string;
  href: string;
  icon?: LucideIcon;
  disabled?: boolean;
  onClick?: () => void;
};

export type NavGroup = {
  title: string;
  links: NavLink[];
  disabled?: boolean;
};

// Venue types
export type VenueMeta = {
  wifi: boolean;
  parking: boolean;
  breakfast: boolean;
  pets: boolean;
};

export type VenueLocation = {
  address?: string;
  city?: string;
  zip?: string;
  country?: string;
  continent?: string;
  lat?: number;
  lng?: number;
};

export type VenueOwner = {
  name: string;
  email: string;
  bio: string;
  avatar: ImageData;
  banner: ImageData;
};

export type VenueResponseData = {
  id: string;
  name: string;
  description: string;
  media: ImageData[];
  price: number;
  maxGuests: number;
  rating: number;
  created: string;
  updated: string;
  meta: VenueMeta;
  location: VenueLocation;
  owner: VenueOwner;
  bookings: BookingsResponseData[];
};

// All venues response type
export type VenuesResponse = ApiResponse<VenueResponseData[], PaginationMeta>;

// Single venue response type
export type SingleVenueResponse = ApiResponse<VenueResponseData>;

export type CustomerResponseData = {
  name: string;
  email: string;
  bio: string;
  avatar: ImageData;
  banner: ImageData;
};

export type BookingsResponseData = {
  id: string;
  dateFrom: string;
  dateTo: string;
  guests: number;
  created: string;
  updated: string;
  customer: CustomerResponseData;
};

export type BookingsResponse = ApiResponse<
  BookingsResponseData[],
  PaginationMeta
>;

// Create venue
export type ManageVenueRequest = {
  name: string;
  description: string;
  media?: ImageData[];
  price: number;
  maxGuests: number;
  rating?: number;
  meta?: VenueMeta;
  location?: VenueLocation;
};

export type ManageVenueResponseData = {
  id: string;
  name: string;
  description: string;
  media?: ImageData[];
  price: number;
  maxGuests: number;
  rating?: number;
  meta?: VenueMeta;
  location?: VenueLocation;
};

export type ManageVenueResponse = ApiResponse<ManageVenueResponseData>;

// Profile bookings
export type ProfileBookingResponseData = {
  id: string;
  dateFrom: string;
  dateTo: string;
  guests: number;
  updated: string;
  created: string;
  venue: Omit<VenueResponseData, "bookings">;
};

export type ProfileBookingResponse = ApiResponse<
  ProfileBookingResponseData[],
  PaginationMeta
>;

// Create booking
export type CreateBookingRequest = {
  dateFrom: string;
  dateTo: string;
  guests: number;
  venueId: string;
};

export type CreateBookingResponseData = {
  id: string;
  dateFrom: string;
  dateTo: string;
  guests: number;
  created: string;
  updated: string;
};

export type CreateBookingResponse = ApiResponse<CreateBookingResponseData>;
