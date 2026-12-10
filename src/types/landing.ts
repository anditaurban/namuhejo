export type GuestSegment = "family" | "community" | "corporate";

export type BentoSpan = "2x2" | "2x1" | "1x1";

export type CategoryCode = "B" | "C" | "D" | "E";

export interface MediaItem {
  id: string;
  url: string;
  alt: string;
  width: number;
  height: number;
}

export interface MissionItem {
  id: string;
  title: string;
  description: string;
}

export interface HighlightItem {
  id: string;
  title: string;
  description: string;
  icon: "map-pin" | "trees" | "sparkles";
}

export interface ContactInfo {
  address: string;
  email: string;
  whatsapp: string;
  instagram_handle: string;
  instagram_url: string;
  website_url: string;
  maps_url: string | null;
  latitude: number | null;
  longitude: number | null;
}

export interface SiteInfo {
  brand_name: string;
  tagline: string;
  about_paragraphs: string[];
  vision: string;
  missions: MissionItem[];
  highlights: HighlightItem[];
  contact: ContactInfo;
}

export interface GlampingFacility {
  id: string;
  label: string;
  icon:
    | "bath"
    | "flame"
    | "droplets"
    | "bed-double"
    | "armchair"
    | "layers"
    | "plug"
    | "utensils"
    | "campfire"
    | "wifi";
}

export interface GlampingInfo {
  title: string;
  subtitle: string;
  capacity_per_unit: number;
  bed_configuration: string;
  price_display: string | null;
  facilities: GlampingFacility[];
  media: MediaItem[];
}

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  category_code: CategoryCode;
  bento_span: BentoSpan;
  summary: string;
  price_display: string | null;
  is_featured: boolean;
  media: MediaItem[];
}

export interface ServiceCategory {
  id: string;
  code: CategoryCode;
  title: string;
  subtitle: string;
  items: ServiceItem[];
}

export interface LandingData {
  site: SiteInfo;
  glamping: GlampingInfo;
  service_categories: ServiceCategory[];
}

export interface LandingDataResponse {
  success: boolean;
  data: LandingData;
  meta: {
    version: string;
    updated_at: string;
    source?: "api" | "fallback";
  };
}

export interface InquiryRequest {
  segment: GuestSegment;
  customer_name: string;
  company_or_community?: string;
  whatsapp_number: string;
  email?: string;
  check_in_date: string;
  nights?: number;
  guest_count: number;
  unit_count?: number;
  selected_service_ids: string[];
  notes?: string;
  source: "landing-page";
  website_trap?: string;
}

export interface InquiryResponse {
  success: boolean;
  data?: {
    inquiry_id: string;
    status: "received";
    whatsapp_redirect_url: string;
    created_at: string;
  };
  error?: {
    code: string;
    message: string;
    details?: Record<string, string[]>;
  };
}
