import { config } from 'dotenv';
config();

import '@/ai/flows/generate-initial-twin-description.ts';
import '@/ai/flows/summarize-health-risks.ts';
import '@/ai/flows/forecast-drug-response.ts';