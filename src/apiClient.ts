import axios from 'axios';

type ApiResponse<T> = {
    data: T;
    // Include other response fields if needed
};

class OptaReachAPIClient {
    private apiKey: string;

    constructor(apiKey: string) {
        this.apiKey = apiKey;
    }

    async listPlatforms(): Promise<ApiResponse<any>> {
        const response = await axios.get('https://optareach.com/api/v1/platforms', {
            headers: { 'x-api-key': this.apiKey }
        });
        return response.data;
    }
    // Define other API methods as needed
}

export default OptaReachAPIClient;