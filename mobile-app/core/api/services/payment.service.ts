import { api } from '../axiosClient';
import {
  Payment,
  PaymentMethod,
  PaymentStatus,
  ApiResponse,
  PaginatedResponse,
} from '../../../types';

export interface InitiatePaymentRequest {
  policyId: string;
  amount: number;
  method: PaymentMethod;
  description?: string;
}

export interface GetPaymentsParams {
  page?: number;
  limit?: number;
  status?: PaymentStatus;
  policyId?: string;
}

export const paymentService = {
  /**
   * Get user's payment history
   */
  getPayments: async (params?: GetPaymentsParams): Promise<ApiResponse<PaginatedResponse<Payment>>> => {
    return api.get<ApiResponse<PaginatedResponse<Payment>>>('/payments', { params });
  },

  /**
   * Get payment by ID
   */
  getPaymentById: async (id: string): Promise<ApiResponse<Payment>> => {
    return api.get<ApiResponse<Payment>>(`/payments/${id}`);
  },

  /**
   * Initiate new payment
   */
  initiatePayment: async (data: InitiatePaymentRequest): Promise<ApiResponse<Payment>> => {
    return api.post<ApiResponse<Payment>>('/payments/initiate', data);
  },

  /**
   * Confirm payment (after external payment gateway processing)
   */
  confirmPayment: async (paymentId: string, transactionId: string): Promise<ApiResponse<Payment>> => {
    return api.post<ApiResponse<Payment>>(`/payments/${paymentId}/confirm`, { transactionId });
  },

  /**
   * Get payment methods for user
   */
  getPaymentMethods: async (): Promise<ApiResponse<PaymentMethod[]>> => {
    return api.get<ApiResponse<PaymentMethod[]>>('/payments/methods');
  },

  /**
   * Get payment statistics
   */
  getPaymentStats: async (): Promise<ApiResponse<{
    total: number;
    completed: number;
    pending: number;
    failed: number;
    totalAmount: number;
  }>> => {
    return api.get('/payments/stats');
  },

  /**
   * Download payment receipt
   */
  downloadReceipt: async (paymentId: string): Promise<Blob> => {
    const response = await api.get(`/payments/${paymentId}/receipt`, {
      responseType: 'blob',
    });
    return response;
  },
};
