import {openai} from '@ai-sdk/openai'
import {generateObject} from 'ai'
import {z} from 'zod'
import 'dotenv/config'


const model = openai('gpt-4o')

/**
 * The generateObject interface enables us to instruct the model to generate structured output in JSON format based on predefined schema.
 */


async function main() {
    await basicStructuredOutput()

    // Generate structured output based on classification requirements
    await classificationStructuredOutput()
}
main()


async function basicStructuredOutput() {
    const result = await generateObject({
        model, 
        schemaName: 'recipe',
        schemaDescription: 'A recipe for pizza.',
        schema: z.object({
            name: z.string(),
            ingredients: z.array(
                z.object({
                    name: z.string(),
                    amount: z.string(),
                })
            ),
            steps: z.array(z.string())
        }),
        prompt: 'Generate a pizza recipe.'
    })
    console.log(JSON.stringify(result.object, null, 2))
}

async function classificationStructuredOutput() {
    const result = await generateObject({
        model, 
        schemaName: 'customer_review', 
        schemaDescription: 'Classification of customer reviews.',
        schema: z.object({
            reasoning: z
            .string()
            .describe('The reasoning behind the classification.'),
            type: z
            .enum(['positive', 'negative'])
            .describe(
                'Sentiment of customer review'
            ),
    }),
    prompt: "Classify the customer review below"+"\n\n" + "I tried the app and it worked exactly as expected."
})
    console.log(JSON.stringify(result.object, null, 2))

}