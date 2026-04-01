import { api } from '../axiosClient';
import {
  Claim,
  ClaimStatus,
  ClaimDocument,
  ApiResponse,
  PaginatedResponse,
} from '../../../types';

export interface SubmitClaimRequest {
  policyId: string;
  amount: number;
  description: string;
}

export interface GetClaimsParams {
  page?: number;
  limit?: number;
  status?: ClaimStatus;
  policyId?: string;
}

export interface UploadClaimDocumentRequest {
  claimId: string;
  documentType: string;
  file: File | Blob;
}

export const claimService = {
  /**
   * Get user's claims
   */
  getClaims: async (params?: GetClaimsParams): Promise<ApiResponse<PaginatedResponse<Claim>>> => {
    return api.get<ApiResponse<PaginatedResponse<Claim>>>('/claims', { params });
  },

  /**
   * Get claim by ID
   */
  getClaimById: async (id: string): Promise<ApiResponse<Claim>> => {
    return api.get<ApiResponse<Claim>>(`/claims/${id}`);
  },

  /**
   * Submit new claim
   */
  submitClaim: async (data: SubmitClaimRequest): Promise<ApiResponse<Claim>> => {
    return api.post<ApiResponse<Claim>>('/claims', data);
  },

  /**
   * Upload claim document
   */
  uploadDocument: async (
    claimId: string,
    documentType: string,
    file: FormData
  ): Promise<ApiResponse<ClaimDocument>> => {
    return api.post<ApiResponse<ClaimDocument>>(`/claims/${claimId}/documents`, file, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },

  /**
   * Get claim documents
   */
  getClaimDocuments: async (claimId: string): Promise<ApiResponse<ClaimDocument[]>> => {
    return api.get<ApiResponse<ClaimDocument[]>>(`/claims/${claimId}/documents`);
  },

  /**
   * Delete claim document
   */
  deleteDocument: async (claimId: string, documentId: string): Promise<ApiResponse<void>> => {
    return api.delete<ApiResponse<void>>(`/claims/${claimId}/documents/${documentId}`);
  },

  /**
   * Cancel claim (only if status is SUBMITTED)
   */
  cancelClaim: async (claimId: string): Promise<ApiResponse<Claim>> => {
    return api.post<ApiResponse<Claim>>(`/claims/${claimId}/cancel`);
  },

  /**
   * Get claim status history
   */
  getClaimHistory: async (claimId: string): Promise<ApiResponse<any[]>> => {
    return api.get<ApiResponse<any[]>>(`/claims/${claimId}/history`);
  },
};
