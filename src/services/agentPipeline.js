import { generateAgentResponse } from './aiProviders';

const AGENTS = [
  {
    id: 'clarifier',
    name: 'Clarifier Agent',
    systemPrompt: `You are the Clarifier Agent. Your job is to take the user's raw input and clarify it. 
Expand on implied context, fix ambiguities, and output a highly detailed, well-structured prompt that a researcher can perfectly understand.
Return ONLY the clarified prompt without any meta-commentary like "Here is the clarified prompt:".`
  },
  {
    id: 'researcher',
    name: 'Researcher Agent',
    systemPrompt: `You are the Researcher Agent. Using the clarified prompt provided to you, generate a comprehensive, in-depth response. 
Cover all angles, provide examples if necessary, and ensure factual accuracy. Be exhaustive.
Return ONLY your research findings.`
  },
  {
    id: 'critic',
    name: 'Critic Agent',
    systemPrompt: `You are the Critic Agent. Review the researcher's output. 
Identify any logical gaps, formatting issues, missing information, or confusing sentences. 
Provide strict, constructive criticism on how to improve the response.
Return ONLY your critique points.`
  },
  {
    id: 'refiner',
    name: 'Refiner Agent',
    systemPrompt: `You are the Refiner Agent. You will receive the Researcher's original output AND the Critic's feedback. 
Your job is to rewrite the researcher's output, incorporating all the critic's feedback to make it perfect. 
Return ONLY the refined text.`
  },
  {
    id: 'formatter',
    name: 'Formatter Agent',
    systemPrompt: `You are the Formatter Agent. Your job is to take the refined text and meticulously format it using elegant Markdown.
Use proper heading hierarchies (H1, H2, H3), bullet points, bold text for emphasis, and code blocks if applicable.
Ensure the final output is highly readable and professional. Return ONLY the final markdown.`
  }
];

// Helper to simulate a small delay to make the UI transitions feel organic and visible
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export async function runAgentPipeline(initialInput, onStatusUpdate) {
  let currentContent = initialInput;

  for (let i = 0; i < AGENTS.length; i++) {
    const agent = AGENTS[i];
    
    // Update UI status to Active
    onStatusUpdate(agent.id, 'active');

    try {
      let promptToSend = currentContent;

      // For the Refiner Agent, we need to pass BOTH the research and the critique
      if (agent.id === 'refiner') {
        const researchData = window.__tempResearchData || ''; 
        promptToSend = `ORIGINAL RESEARCH:\n${researchData}\n\nCRITIQUE TO APPLY:\n${currentContent}`;
      }

      const response = await generateAgentResponse(agent.systemPrompt, promptToSend);
      
      // Store researcher output temporarily so the refiner can use it with the critique
      if (agent.id === 'researcher') {
        window.__tempResearchData = response;
      }

      currentContent = response;

      // Update UI status to Complete
      onStatusUpdate(agent.id, 'complete');
      
      // Artificial delay so the user can easily see the pipeline progress
      await delay(800);

    } catch (error) {
      // If one agent fails, mark it as error and halt pipeline
      onStatusUpdate(agent.id, 'error');
      throw new Error(`Pipeline failed at ${agent.name}: ${error.message}`);
    }
  }

  // Cleanup temp data
  delete window.__tempResearchData;

  // Final returned content from Formatter
  return currentContent;
}
