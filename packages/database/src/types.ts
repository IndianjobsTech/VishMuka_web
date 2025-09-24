// Re-export Prisma types for use across services
export type {
  User,
  Organization,
  Employee,
  Department,
  TimeOffRequest,
  PerformanceReview,
  Vendor,
  Product,
  PurchaseOrder,
  Customer,
  Lead,
  Account,
  Contact,
  Opportunity,
  Activity,
  SupportTicket,
  PayPeriod,
  PayStub,
  Benefit,
  BenefitEnrollment,
  LetterTemplate,
  Letter,
  AuditLog,
  UserRole,
  Gender,
  MaritalStatus,
  EmploymentType,
  TimeOffType,
  RequestStatus,
  ReviewStatus,
  PurchaseOrderStatus,
  MovementType,
  LeadSource,
  LeadStatus,
  OpportunityStage,
  ActivityType,
  ActivityStatus,
  Priority,
  TicketStatus,
  PayPeriodStatus,
  PayStubStatus,
  BenefitType,
  EnrollmentStatus,
  LetterCategory,
  LetterStatus,
} from '@prisma/client';

// Custom types for API responses
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
  pagination?: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}

export interface PaginationParams {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  search?: string;
}

export interface AuthUser {
  id: string;
  email: string;
  username: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  organizationId: string;
  isActive: boolean;
  isVerified: boolean;
}

export interface JWTPayload {
  userId: string;
  organizationId: string;
  role: UserRole;
  iat?: number;
  exp?: number;
}

// Service-specific types
export interface CreateEmployeeData {
  firstName: string;
  lastName: string;
  email: string;
  jobTitle: string;
  departmentId?: string;
  salary?: number;
  startDate: Date;
  employmentType?: EmploymentType;
}

export interface CreateLeadData {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  company?: string;
  jobTitle?: string;
  source?: LeadSource;
  assignedToId?: string;
}

export interface CreateOpportunityData {
  name: string;
  description?: string;
  amount?: number;
  closeDate?: Date;
  accountId?: string;
  ownerId?: string;
}

export interface PayrollCalculation {
  baseSalary: number;
  overtime: number;
  bonus: number;
  commission: number;
  grossPay: number;
  federalTax: number;
  stateTax: number;
  socialSecurity: number;
  medicare: number;
  retirement: number;
  healthInsurance: number;
  otherDeductions: number;
  totalDeductions: number;
  netPay: number;
  regularHours?: number;
  overtimeHours?: number;
}