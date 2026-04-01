import { api } from '../axiosClient';
import {
  Policy,
  InsurancePlan,
  InsuranceType,
  ApiResponse,
  PaginatedResponse,
} from '../../../types';

export interface PurchasePolicyRequest {
  planId: string;
  startDate: string;
}

export interface GetPoliciesParams {
  page?: number;
  limit?: number;
  status?: string;
  type?: InsuranceType;
}

export interface GetPlansParams {
  type?: InsuranceType;
  page?: number;
  limit?: number;
}

export const policyService = {
  /**
   * Get all insurance plans
   */
  getPlans: async (params?: GetPlansParams): Promise<ApiResponse<PaginatedResponse<InsurancePlan>>> => {
    return api.get<ApiResponse<PaginatedResponse<InsurancePlan>>>('/policies/plans', { params });
  },

  /**
   * Get insurance plan by ID
   */
  getPlanById: async (id: string): Promise<ApiResponse<InsurancePlan>> => {
    return api.get<ApiResponse<InsurancePlan>>(`/policies/plans/${id}`);
  },

  /**
   * Get plans by insurance type
   */
  getPlansByType: async (type: InsuranceType): Promise<ApiResponse<InsurancePlan[]>> => {
    return api.get<ApiResponse<InsurancePlan[]>>(`/policies/plans/type/${type}`);
  },

  /**
   * Get user's policies
   */
  getUserPolicies: async (params?: GetPoliciesParams): Promise<ApiResponse<PaginatedResponse<Policy>>> => {
    return api.get<ApiResponse<PaginatedResponse<Policy>>>('/policies', { params });
  },

  /**
   * Get policy by ID
   */
  getPolicyById: async (id: string): Promise<ApiResponse<Policy>> => {
    return api.get<ApiResponse<Policy>>(`/policies/${id}`);
  },

  /**
   * Purchase new insurance policy
   */
  purchasePolicy: async (data: PurchasePolicyRequest): Promise<ApiResponse<Policy>> => {
    return api.post<ApiResponse<Policy>>('/policies/purchase', data);
  },

  /**
   * Renew existing policy
   */
  renewPolicy: async (policyId: string): Promise<ApiResponse<Policy>> => {
    return api.post<ApiResponse<Policy>>(`/policies/${policyId}/renew`);
  },

  /**
   * Cancel policy
   */
  cancelPolicy: async (policyId: string, reason?: string): Promise<ApiResponse<Policy>> => {
    return api.post<ApiResponse<Policy>>(`/policies/${policyId}/cancel`, { reason });
  },

  /**
   * Get policy documents
   */
  getPolicyDocuments: async (policyId: string): Promise<ApiResponse<string[]>> => {
    return api.get<ApiResponse<string[]>>(`/policies/${policyId}/documents`);
  },

  /**
   * Download policy document
   */
  downloadPolicyDocument: async (policyId: string, documentId: string): Promise<Blob> => {
    const response = await api.get(`/policies/${policyId}/documents/${documentId}`, {
      responseType: 'blob',
    });
    return response;
  },
};
