//Node js mai agar hamko apis ke sath deal karna hai to we need to import the https module


import https from "https";
import chalk from "chalk";

//How we call api in nodejs
const getjoke=()=>{
    const url='https://official-joke-api.appspot.com/random_joke';
    https.get(url,(response)=>{
        let data="";
        response.on('data',(chunks)=>{
            
            data+=chunks;
            //data is the event here jisko on listen kar rha hai 

        })
        //here end is also an event
        response.on('end',()=>{
            //we are getting data in chunks(JSON format) which is not readable so we need to parse it to make it readable. 
            // To JSON.parse() uss string ko javascript object bna deta hai
            const joke=JSON.parse(data);
            console.log(joke);
            console.log(`Here is a random ${joke.type} joke:`);
            console.log(chalk.red(joke.setup));
            console.log(chalk.blue.bgRed.bold(joke.punchline));
        })
        response.on('error',(error)=>{
            console.log(`Some error occured',${error.message}`);
        })
    })

}

getjoke();
