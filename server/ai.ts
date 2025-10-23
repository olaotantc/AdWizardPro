import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export interface AIAnalysisResult {
  category: string;
  description: string;
  suggestedModels: string[];
  suggestedPoses: string[];
  suggestedScenes: string[];
  targetAudience: string;
  adConcepts: string[];
}

export async function analyzeProductImage(imageUrl: string): Promise<AIAnalysisResult> {
  try {
    // Use GPT-4 Vision to analyze the product image
    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "user",
          content: [
            {
              type: "text",
              text: `Analyze this product image and provide suggestions for creating professional advertising content. 
              
              Return a JSON response with:
              1. category: Product category (e.g., "Fashion", "Electronics", "Beauty", "Food")
              2. description: Brief description of the product
              3. suggestedModels: Array of 6 model types that would work well (e.g., "Professional Female Model 25-30", "Athletic Male Model")
              4. suggestedPoses: Array of 6 pose descriptions (e.g., "Confident standing pose", "Lifestyle casual sitting")
              5. suggestedScenes: Array of 6 scene/background suggestions (e.g., "Modern minimalist studio", "Urban outdoor setting")
              6. targetAudience: Who this product appeals to
              7. adConcepts: Array of 3 creative ad concept ideas
              
              Make suggestions specific and actionable for creating professional advertisements.`,
            },
            {
              type: "image_url",
              image_url: {
                url: imageUrl,
              },
            },
          ],
        },
      ],
      response_format: { type: "json_object" },
      max_tokens: 1500,
    });

    const content = response.choices[0].message.content;
    if (!content) {
      throw new Error("No response from OpenAI");
    }

    const analysis: AIAnalysisResult = JSON.parse(content);
    return analysis;
  } catch (error) {
    console.error("Error analyzing image with OpenAI:", error);
    
    // Fallback to generic suggestions
    return {
      category: "Product",
      description: "Professional product requiring advertising creative",
      suggestedModels: [
        "Professional Female Model 25-30",
        "Professional Male Model 30-35",
        "Lifestyle Female Model 20-25",
        "Athletic Male Model 25-30",
        "Mature Professional Model 40+",
        "Youth Model 18-22"
      ],
      suggestedPoses: [
        "Confident standing pose",
        "Casual sitting lifestyle",
        "Dynamic action pose",
        "Professional portrait",
        "Relaxed natural pose",
        "Engaging with product"
      ],
      suggestedScenes: [
        "Modern minimalist studio",
        "Urban outdoor setting",
        "Luxury interior",
        "Natural outdoor environment",
        "Contemporary office space",
        "Vibrant lifestyle setting"
      ],
      targetAudience: "General consumers",
      adConcepts: [
        "Lifestyle integration showcasing product in daily use",
        "Premium positioning with elegant composition",
        "Active lifestyle highlighting product benefits"
      ]
    };
  }
}

export async function generateImageDescription(prompt: string): Promise<string> {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content: "You are an expert at creating detailed image generation prompts for DALL-E. Create vivid, specific descriptions optimized for generating high-quality advertising images."
        },
        {
          role: "user",
          content: `Create a detailed image generation prompt for: ${prompt}
          
          Make it suitable for professional advertising photography. Include details about lighting, composition, and style.
          Keep it under 400 characters.`
        }
      ],
      max_tokens: 200,
    });

    return response.choices[0].message.content || prompt;
  } catch (error) {
    console.error("Error generating image description:", error);
    return prompt;
  }
}
