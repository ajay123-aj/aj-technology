export interface AjWebLead {
  _id: string;
  deviceId: string;
  visitCount: number;
  lastSyncedAt: string;
  firstSeenAt: string;
  latitude: number;
  longitude: number;
  locationAccuracy: number;
  ip: string;
  forwardedFor: string;
  userAgent: string;
  browserName: string;
  browserVersion: string;
  engineName: string;
  engineVersion: string;
  osName: string;
  osVersion: string;
  deviceVendor: string;
  deviceModel: string;
  deviceType: string;
  cpuArchitecture: string;
  language: string;
  languages: string[];
  timezone: string;
  screenWidth: number;
  screenHeight: number;
  colorDepth: number;
  pixelRatio: number;
  viewportWidth: number;
  viewportHeight: number;
  referrer: string;
  pageUrl: string;
  fcmToken: string;
  fcmPermissionGranted: boolean;
  lifetimeOpenCount: number;
  extra: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
}

export interface AjWebLeadsPagination {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface AjWebLeadsListResponse {
  data: AjWebLead[];
  pagination: AjWebLeadsPagination;
}
