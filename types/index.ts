export type ServiceId =
  | 'vehicle-registration'
  | 'change-of-ownership'
  | 'documentation-renewal'
  | 'drivers-license-fresh'
  | 'drivers-license-renewal'
  | 'license-reissue'
  | 'driving-training'
  | 'dealer-plate'
  | 'driving-extract';

export interface Service {
  id: ServiceId;
  title: string;
  description: string;
  requirements?: string[];
  covers?: string[];
  optional?: string[];
  notice?: string;
  price: number;
  priceLabel: string;
  formFields?: FormField[];
}

export interface FormField {
  name: string;
  label: string;
  type: 'text' | 'date' | 'tel' | 'select' | 'file';
  required: boolean;
  options?: string[];
  accept?: string;
}

export type ApplicationStatus = 'pending' | 'processing' | 'ready' | 'completed' | 'rejected';

export interface Application {
  id: string;
  application_id: string;
  service_id: ServiceId;
  service_title: string;
  full_name: string;
  email: string;
  phone: string;
  form_data: Record<string, string>;
  documents: string[];
  status: ApplicationStatus;
  notes?: string;
  created_at: string;
  updated_at: string;
}
