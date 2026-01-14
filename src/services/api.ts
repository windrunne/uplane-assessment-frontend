import { config, getImageFullUrl } from '../config';
import { ApiResponse, ImageRecord } from '../types';

const API_BASE = `${config.apiBaseUrl}/images`;

export const api = {
  /**
   * Upload an image and process it (remove background + flip)
   */
  async uploadAndTransform(file: File): Promise<ApiResponse<ImageRecord>> {
    const formData = new FormData();
    formData.append('image', file);

    const response = await fetch(`${API_BASE}/upload`, {
      method: 'POST',
      body: formData,
    });

    return response.json();
  },

  /**
   * Get all processed images
   */
  async getImages(): Promise<ApiResponse<ImageRecord[]>> {
    const response = await fetch(API_BASE);
    return response.json();
  },

  /**
   * Get image metadata by ID
   */
  async getImageInfo(id: string): Promise<ApiResponse<ImageRecord>> {
    const response = await fetch(`${API_BASE}/${id}/info`);
    return response.json();
  },

  /**
   * Delete an image by ID
   */
  async deleteImage(id: string): Promise<ApiResponse> {
    const response = await fetch(`${API_BASE}/${id}`, {
      method: 'DELETE',
    });
    return response.json();
  },

  /**
   * Get the URL for a processed image
   */
  getImageUrl(id: string): string {
    return `${API_BASE}/${id}`;
  },

  /**
   * Get the full shareable URL for an image
   */
  getShareableUrl(id: string): string {
    return getImageFullUrl(id);
  },
};
