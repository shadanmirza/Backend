import { HumanMessage } from "@langchain/core/messages";
import { StateSchema, MessagesValue, StateGraph, START, END, ReducedValue, type GraphNode } from "@langchain/langgraph";
import { z } from "zod"
import { createAgent, providerStrategy } from "langchain";
import { geminiModel } from "./models.service.js"
import { cohereModel } from "./models.service.js"
import { nvidiaModel } from "./models.service.js"

const state = new StateSchema({
    problem: z.string().default(""),
    solution_1: new ReducedValue(z.string().default(""), {
        reducer: (current, next) => {
            return next
        }
    }),
    solution_2: new ReducedValue(z.string().default(""), {
        reducer: (current, next) => {
            return next
        }
    }),
    judge_recommendation: new ReducedValue(z.object({
        solution_1_score: z.number(),
        solution_2_score: z.number(),
        solutions_reasoning: z.string()
    }).default({
        solution_1_score: 0,
        solution_2_score: 0,
        solutions_reasoning: ""
    }), {
        reducer: (current, next) => {
            return next
        }
    })
})

const solutionNode: GraphNode<typeof state> = async (state) => {

    console.log("solution node started")

    const [gemini_solution, cohere_solution] = await Promise.all([
        geminiModel.invoke(state.problem),
        cohereModel.invoke(state.problem)
    ])

    return {
        solution_1: gemini_solution.text,
        solution_2: cohere_solution.text,
    }   
}

const judgeNode: GraphNode<typeof state> = async (state) => {

    console.log("Judge node started")

    const {solution_1, solution_2, problem} = state;

    const judge = createAgent({
        model: nvidiaModel,
        tools:[],
        responseFormat:providerStrategy(z.object({
            solution_1_score: z.number().min(0).max(10),
            solution_2_score: z.number().min(0).max(10),
            solutions_reasoning: z.string()
        })),
        systemPrompt: `You are an impartial evaluator comparing two proposed solutions to the same problem.

        Score each solution from 0 to 10 based on:
            - Correctness and completeness
            - How well it addresses the stated problem and constraints
            - Clarity and practicality
            - Efficiency, where relevant

        Use the same standards for both solutions. Do not reward length or confident wording; do not assume claims are correct without support. Give partial credit when appropriate. A score of 0 means the solution is unusable or entirely incorrect, and 10 means it is fully correct, complete, and well justified. If the solutions are similarly strong, their scores should reflect that.

        In solutions_reasoning, explain the score for each solution separately and identify the specific strengths, weaknesses, or omissions that affected it. Do not invent requirements or facts that are not in the problem or solutions. Return only the requested structured response.`
    })

    const judgeResponse = await judge.invoke({
        messages: [
            new HumanMessage(`
                    Problem: ${problem}

                Solution 1:
                ${solution_1}

                Solution 2:
                ${solution_2}
                `)
        ]
    })

    const result = judgeResponse.structuredResponse

    return {
        judge_recommendation: result
    }
}

const graph = new StateGraph(state)
    .addNode("solution", solutionNode)
    .addNode("judge", judgeNode)
    .addEdge(START, "solution")
    .addEdge("solution", "judge")
    .addEdge("judge", END)
    .compile();


export default async function (userMessage: string) {
    const result = await graph.invoke({
        problem: userMessage        
    })
    return result; 
}