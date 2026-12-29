const fs = require('fs').promises;
const path = require('path');
//fs sync = só dá continuidade ao código quando terminar sua execução
//fs normal = funciona de forma assincrona permitindo o fluxo do código enquando é resolvido o problema

//ler os arquivos dentro da pasta especificada//
//precisa do path para não ler arquivos um nivel acima do atual
 fs.readdir(path.resolve(__dirname))
     .then(files => console.log(files))
     .catch(e => console.log(e))

    console.log(__dirname)
