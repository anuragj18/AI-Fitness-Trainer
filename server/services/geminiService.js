const model = require("../config/gemini");

const generateWorkoutPlan = async (userData) => {
    const {
        age,
        gender,
        height,
        weight,
        goal,
        experience,
        workoutDays,
    } = userData;

    const prompt = `
You are a professional certified fitness trainer.

Generate a ${workoutDays}-day workout plan.

User Details:
Age: ${age}
Gender: ${gender}
Height: ${height} cm
Weight: ${weight} kg
Goal: ${goal}
Experience: ${experience}

Return ONLY valid JSON.

Format:
{
  "days":[
    {
      "day":"Day 1",
      "focus":"Chest & Triceps",
      "warmup":"5 minutes light cardio",
      "exercises":[
        {
          "name":"Bench Press",
          "sets":4,
          "reps":"8-10",
          "rest":"90 sec"
        }
      ],
      "cooldown":"Stretching"
    }
  ]
}

Do not use markdown.
Do not use triple backticks.
Return JSON only.
`;

    const result = await model.generateContent(prompt);

    let response = result.response.text();

    response = response
        .replace(/```json/g, "")
        .replace(/```/g, "")
        .trim();

    return JSON.parse(response);
};
const generateDietPlan = async (data) => {

    const prompt = `
Create a healthy diet plan.

Age: ${data.age}
Gender: ${data.gender}
Height: ${data.height} cm
Weight: ${data.weight} kg

Goal: ${data.goal}

Diet Preference: ${data.dietPreference}

Meals Per Day: ${data.mealsPerDay}

Return ONLY valid JSON in this format:

{
  "dietPlan": {
    "Breakfast": [],
    "Lunch": [],
    "Snack": [],
    "Dinner": []
  }
}
`;

    const result = await model.generateContent(prompt);

    const text = result.response.text();

    const cleaned = text
        .replace(/```json/g, "")
        .replace(/```/g, "")
        .trim();

    return JSON.parse(cleaned);

};
const generateChatResponse = async (question) => {

    const prompt = `
You are an expert AI Fitness Coach.

Answer only questions related to:

- Fitness
- Gym
- Workouts
- Diet
- Nutrition
- Muscle Building
- Fat Loss
- Cardio
- Supplements
- Healthy Lifestyle

If the user asks anything unrelated to fitness, politely reply:

"I can only answer fitness and health-related questions."

User Question:
${question}

Provide a clear, helpful, and concise answer.
`;

    const result = await model.generateContent(prompt);

    return result.response.text();

};

module.exports = {
    generateWorkoutPlan,
    generateDietPlan,
    generateChatResponse
};