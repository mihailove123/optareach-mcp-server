import OptaReachAPIClient from '../src/apiClient';

describe('OptaReachAPIClient', () => {
    let client: OptaReachAPIClient;

    beforeAll(() => {
        client = new OptaReachAPIClient(process.env.OPTAREACH_API_KEY!);
    });

    test('Should list platforms', async () => {
        const platforms = await client.listPlatforms();
        expect(platforms).toBeDefined();
    });
});