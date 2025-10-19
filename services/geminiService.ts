// Fix: Imported Type for schema definition and Institution/AICommand for the new function.
import { GoogleGenAI, Type } from "@google/genai";
// Fix: Added Institution and AICommand to imports
import { Student, Institution, AICommand } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateStudentSummary = async (student: Student): Promise<string> => {
  try {
    const prompt = `
      Based on the following student data, generate a brief, encouraging summary of their profile in 2-3 sentences. 
      Highlight their strengths from interests, experience and achievements.
      Gently mention their areas for improvement ('weaknesses') as opportunities for growth.

      Student Name: ${student.name}
      Course: ${student.course}
      Interests: ${student.interests.join(', ')}
      Weaknesses: ${student.weaknesses.join(', ')}
      Achievements: ${student.achievements.map(a => a.title).join(', ')}
      Experience: ${student.experience.map(e => e.title).join(', ')}

      Summary:
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    
    return response.text.trim();
  } catch (error) {
    console.error("Error generating student summary:", error);
    if (error instanceof Error && error.message.includes('API key not valid')) {
       return "Could not generate summary: The API key is not valid. Please check your configuration.";
    }
    return "An error occurred while generating the student summary.";
  }
};

// Fix: Added the processAdminCommand function to handle AI commands from the admin dashboard.
export const processAdminCommand = async (
  command: string,
  students: Student[],
  institutions: Institution[]
): Promise<AICommand> => {
  try {
    const studentProperties = `
      - name (string)
      - course (string)
      - progress (number, 0-100)
      - interests (array of strings)
    `;
    const institutionProperties = `
      - name (string)
    `;

    const prompt = `
      You are an AI assistant for a student management dashboard.
      Your task is to interpret a natural language command and translate it into a structured JSON command.
      The command will be one of the following actions: 'filter_students', 'find_student', 'summarize_student', or 'unknown'.

      Available student properties for filtering and finding: ${studentProperties}
      Available institution properties for filtering: ${institutionProperties}

      Here are the available institutions:
      ${institutions.map(i => `- ${i.name}`).join('\n')}

      Rules:
      1.  For 'filter_students', provide parameters for filtering.
          - For progress, use 'progress_gt' (greater than) or 'progress_lt' (less than).
          - 'course' and 'interest' filters should be partial, case-insensitive matches.
          - 'institutionName' should be a partial, case-insensitive match on the institution's name.
      2.  For 'find_student' or 'summarize_student', you must extract a 'studentName'.
      3.  If the command is unclear or cannot be mapped to an action, use the 'unknown' action and provide a 'reason'.

      User command: "${command}"

      Based on the command, generate a JSON object with 'action' and 'params'.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            action: {
              type: Type.STRING,
              enum: ['filter_students', 'find_student', 'summarize_student', 'unknown']
            },
            params: {
              type: Type.OBJECT,
              properties: {
                course: { type: Type.STRING },
                progress_gt: { type: Type.NUMBER },
                progress_lt: { type: Type.NUMBER },
                interest: { type: Type.STRING },
                institutionName: { type: Type.STRING },
                studentName: { type: Type.STRING },
                reason: { type: Type.STRING }
              }
            }
          },
          required: ['action']
        }
      }
    });

    let jsonStr = response.text.trim();
    if (jsonStr.startsWith('```json')) {
      jsonStr = jsonStr.substring(7, jsonStr.length - 3).trim();
    } else if (jsonStr.startsWith('```')) {
      jsonStr = jsonStr.substring(3, jsonStr.length - 3).trim();
    }
    
    return JSON.parse(jsonStr) as AICommand;

  } catch (error) {
    console.error("Error processing admin command:", error);
    return {
      action: 'unknown',
      params: {
        reason: 'An error occurred while processing your command.'
      }
    };
  }
};
