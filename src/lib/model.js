import { createOpenAI } from '@ai-sdk/openai';
import 'dotenv/config'

const localModel = createOpenAI({
  apiKey:  process.env.API_KEY,
  baseURL: 'http://172.16.0.149:3000/v1',
});

const model = localModel.chat('ysjx')

export default model