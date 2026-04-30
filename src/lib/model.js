import { createOpenAI } from '@ai-sdk/openai';
import 'dotenv/config'

const localModel = createOpenAI({
  apiKey:  process.env.API_KEY,
  baseURL: process.env.BASE_URL,
});

const model = localModel.chat(process.env.MODEL_NAME)

export default model