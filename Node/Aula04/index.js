const fs = require('fs').promises;
const path = require('path');
//lê de forma erronea a pasta atual e mostra 
//os arquivo e pastas que estam um nivel acima do correto
//fs.readdir('./')

//exemplo de leitura de arquivos usando fs
// fs.readdir(path.resolve(__dirname))
//     .then(files => console.log(files))
//     .catch(e => console.log(e));

async function readdir() {
    rootDir = rootDir || path.resolve(__dirname);
    const files = await fs.readdir(rootDir);
    walk(files);
}

async function walk(files, rootDir) {
    for(let file of files) {
        const fileFullPath = path.resolve(rootDir, file);
        const stats = await fs.stat(fileFullPath);

        if(/\.git/g.test(fileFullPath)) continue;
        if(/node_modules/g.test(fileFullPath)) continue;

        if(stats.isDirectory()) {
            readdir(fileFullPath);
            continue;
        }

        if(!/\.html$/g.test(fileFullPath)) continue;
        console.log(fileFullPath);
    }
}
//parece estar com erro nessa linha
readdir('\Alura-Fatecrl\UdemyJS\Node');

