export interface IVerifyResponse {
	success: boolean
	detail?: string
}

export interface VerifyRequest {
	proof: any
	app_id: `app_${string}`
	action: string
	signal: string
}

export const verifyProof = async (request: VerifyRequest): Promise<IVerifyResponse> => {
	try {
		const response = await fetch('/v2/user/worldIdVerify', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify(request),
		})

		if (!response.ok) {
			throw new Error(`Verification failed with status ${response.status}`)
		}

		return (await response.json()) as IVerifyResponse
	} catch (error) {
		console.error('Verification error:', error)
		throw error
	}
}