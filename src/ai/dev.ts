import { config } from 'dotenv';
config();

import '@/ai/flows/security-rule-suggestion.ts';
import '@/ai/flows/conceptual-explanation-flow.ts';
import '@/ai/flows/code-snippet-generation.ts';