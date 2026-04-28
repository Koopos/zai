import { generateText } from 'ai';
import model from './lib/model.js';


const result = await generateText({
  model: model,
  messages: [
    { role: 'user', content: '你好，介绍一下自己' }
  ],
});

console.log(result.text);