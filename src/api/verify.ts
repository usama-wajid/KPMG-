export interface IVerifyResponse {
  success: boolean;
  detail?: string;
}

export interface VerifyRequest {
  proof: {
    verification_level: string;
    credential_type: string;
    merkle_root: string;
    nullifier_hash: string;
    proof: string;
  };
  app_id: `app_${string}`;
  action: string;
  signal: string;
}

export const verifyWorldID = async (request: VerifyRequest): Promise<IVerifyResponse> => {
  try {
    console.log('verifyWorldID called with request:', request);
    
    // For now, we'll simulate the verification since we don't have a backend API
    // In a real implementation, this would call your backend API endpoint
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Mock successful verification response
    const mockResponse: IVerifyResponse = {
      success: true,
      detail: 'Verification successful',
      // Add other required fields based on IVerifyResponse interface
    };
    
    console.log('Mock verification response:', mockResponse);
    return mockResponse;
    
    // Uncomment below when you have a real backend API:
    /*
    const response = await fetch('/api/verify', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(request),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result = await response.json() as IVerifyResponse;
    return result;
    */
  } catch (error) {
    console.error('Verification error:', error);
    throw error;
  }
};

// Alternative function that can be used directly with the World ID proof
export const verifyProof = async (
  proof: any,
  app_id: `app_${string}`,
  action: string,
  signal: string
): Promise<IVerifyResponse> => {
  return verifyWorldID({ proof, app_id, action, signal });
};