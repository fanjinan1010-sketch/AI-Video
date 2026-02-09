
import { GoogleGenAI } from "@google/genai";
import { BookInfo } from "../types";

const getAIClient = () => {
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

export const generateCopywriting = async (bookInfo: BookInfo, targetSeconds: number): Promise<string> => {
  const ai = getAIClient();
  const targetChars = Math.floor(targetSeconds * 4.5);
  
  const prompt = `
    请基于以下图书信息，创作一段适合短视频口播的文案。
    书名：${bookInfo.title}
    作者：${bookInfo.author}
    简介：${bookInfo.description}
    卖点：${bookInfo.sellingPoints}
    受众：${bookInfo.targetAudience}

    要求：
    1. 语气亲切、有吸引力。
    2. 字数控制在 ${targetChars} 字左右（对应 ${targetSeconds} 秒时长）。
    3. 突出核心卖点，开头要吸睛，结尾有行动号召。
    4. 只返回文案正文，不要包含任何标签或说明。
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });
    return response.text || "";
  } catch (error) {
    console.error("AI Generation Error:", error);
    throw error;
  }
};

export const refineCopywriting = async (
  currentText: string, 
  bookInfo: BookInfo, 
  mode: 'reduce' | 'expand', 
  targetSeconds: number
): Promise<string> => {
  const ai = getAIClient();
  const targetChars = Math.floor(targetSeconds * 4.5);
  
  const prompt = mode === 'reduce' 
    ? `请精简以下文案至 ${targetChars} 字左右。在不改变图书核心卖点（${bookInfo.sellingPoints}）的前提下，压缩字数，保持逻辑连贯。\n原文：${currentText}`
    : `请扩写以下文案至 ${targetChars} 字左右。基于图书详情（${bookInfo.description}）补充描述，填补篇幅空白，增加内容丰富度，但不要显得啰嗦。\n原文：${currentText}`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });
    return response.text || "";
  } catch (error) {
    console.error("AI Refine Error:", error);
    throw error;
  }
};
