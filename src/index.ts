import express, { Request, Response } from 'express';
import dotenv from 'dotenv';
import OptaReachAPIClient from './apiClient';
import apiEndpoints from './apiEndpoints';

dotenv.config();

const app = express();
const PORT = process.env.PORT ? parseInt(process.env.PORT) : 3000;
const client = new OptaReachAPIClient(process.env.OPTAREACH_API_KEY!);

app.get('/', (req: Request, res: Response) => {
    res.send('OptaReach MCP Server is running!');
});

app.get(apiEndpoints.getPlatforms, async (req: Request, res: Response) => {
    try {
        const platforms = await client.listPlatforms();
        res.json(platforms);
    } catch (error: any) {
        res.status(500).send(`Error fetching platforms: ${error.message}`);
        console.error(error); // Log the error for debugging purposes
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});