import { ChatGroq } from "@langchain/groq"
import dotenv from 'dotenv'
import { stdin, stdout } from "process"
import rl from 'readline/promises'

const readline = rl.createInterface({
  input: stdin,
  output:stdout
})


//const Input=await readline.question('Enter Your Message:')

dotenv.config({
    path:'./env'
})
const llm = new ChatGroq({
    model: "openai/gpt-oss-120b",
    apiKey:process.env.API_KEY
})


while(true){
    const Input=await readline.question('Enter Your Message:')
    const response=await llm.invoke(Input)
    console.log(response);
}
