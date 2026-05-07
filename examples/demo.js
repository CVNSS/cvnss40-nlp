const nlp=require('../src'); const input=process.argv.slice(2).join(' ')||'Xoài tứ quý Thạnh Hải'; console.log(JSON.stringify(nlp.tokenizeForNLP(input), null, 2));
