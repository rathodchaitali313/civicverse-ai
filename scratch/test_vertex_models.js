const { VertexAI } = require('@google-cloud/vertexai');

async function testModel() {
  const projectId = 'challenge-495015';
  const location = 'us-central1';
  
  const vertexAI = new VertexAI({ project: projectId, location: location });
  
  const models = ['gemini-1.5-flash', 'gemini-1.5-flash-001', 'gemini-1.0-pro'];
  
  for (const modelId of models) {
    try {
      const model = vertexAI.getGenerativeModel({ model: modelId });
      const result = await model.generateContent("test");
      console.log(`Success with ${modelId}`);
      return;
    } catch (e) {
      console.error(`Error with ${modelId}:`, e.message);
    }
  }
}

testModel();
