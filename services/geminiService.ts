
import { GoogleGenAI, Type } from "@google/genai";
import type { Task } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const taskGenerationSchema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      id: {
        type: Type.NUMBER,
        description: 'A unique identifier for the task.'
      },
      title: {
        type: Type.STRING,
        description: 'A short, engaging title for the task.'
      },
      description: {
        type: Type.STRING,
        description: 'A brief explanation of what the user needs to do.'
      },
      reward: {
        type: Type.NUMBER,
        description: 'The amount of SHIB tokens awarded for completing the task.'
      },
    },
    required: ['id', 'title', 'description', 'reward'],
  },
};

export const generateTasks = async (): Promise<Task[]> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: "Generate a list of 5 creative tasks for a Telegram bot where users earn Shiba (SHIB) tokens. Tasks should be simple, like following a social media account, joining a group, or sharing a post. Ensure each task has a unique ID from 1 to 5.",
      config: {
        responseMimeType: "application/json",
        responseSchema: taskGenerationSchema,
      },
    });
    
    const jsonString = response.text.trim();
    const tasks = JSON.parse(jsonString) as Task[];
    return tasks;
  } catch (error) {
    console.error("Error generating tasks with Gemini:", error);
    // Return fallback tasks if API fails
    return [
      { id: 1, title: 'Follow us on X (Twitter)', description: 'Click the link and follow our official X account for the latest updates.', reward: 5000 },
      { id: 2, title: 'Join our Telegram Channel', description: 'Become a part of our community on Telegram to chat with other members.', reward: 7500 },
      { id: 3, title: 'Retweet our Pinned Post', description: 'Go to our X profile and retweet the pinned post to spread the word.', reward: 10000 },
      { id: 4, title: 'Watch our YouTube Intro', description: 'Watch our 1-minute introduction video on YouTube to learn about our project.', reward: 6000 },
      { id: 5, title: 'Daily Check-in', description: 'Simply check in once a day to claim your reward!', reward: 2000 },
    ];
  }
};
