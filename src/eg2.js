import { generateText } from 'ai';
import model from './lib/model.js';
import { tool } from 'ai';
import z from 'zod';

const messages = [
    {
        role: 'user',
        content: '南昌天气怎么样？'
    }
]
const weatherTool  = tool({
    description: 'Get the weather in a location',
    inputSchema: z.object({
        location: z.string().describe('the location to get the weather for ')
    }),
    inputExamples: [
    { input: { location: 'San Francisco' } },
    { input: { location: 'London' } },
  ],
    execute:({location}) => {
        return { temperature: 72, conditions: 'sunny' }
    }
})

const res= await generateText({
    model: model,
    tools: {
        weatherTool
    },
    messages
})
messages.push(...res.response.messages);

const res2 = await generateText({
    model: model,
    tools: {
        weatherTool
    },
    messages
})


console.log(res2.text)