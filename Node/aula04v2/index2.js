const fs = require('fs').promises;
const path = require('path');
//recebe o caminho do diretorio a ser lido como parametro
async function readdir(rootDir) {
    //se o parametro for vazio ele usa o path para mostrar o caminho se não ele usa o que foi digitado
    rootDir = rootDir || path.resolve(__dirname, '..', '..');
    //armazena em files os arquivos que estão no diretorio passado
    const files = await fs.readdir(rootDir);
    // usa os dois parametros para compor o fileFullPath
    walk(files, rootDir);
}

async function walk(files, rootDir) {
    for(let file of files) {
        // path pega como parametro rootDir que é o caminho até o diretorio 
        // e file que é o nome do arquivo atual no laço e junta os dois da esquerda para a direita
        // /home/documents/src/(caminho do diretorio) + index.html(nome do arquivo)
        // formando /home/documents/src/index.html
        const fileFullPath = path.resolve(rootDir, file);
        //pega os status do arquivo atual do laço, com esses dados você consegue usar metodos para saber se isFile ou isDirectory
        const stats = await fs.stat(fileFullPath);
        //continue é igual a ignorar
        //\faz com que o . seja interpletado como um ponto literal,g.test(fileFullPath) 
        // retorna true ou false para dizer se encontrou ou não, nesse caso ele não tem utilidade
        if(/\.git/g.test(fileFullPath)) continue;

        if(/node_modules/g.test(fileFullPath)) continue;
        
        if(stats.isDirectory()) {
            readdir(fileFullPath);
        }
        if(!/\.css$/g.test(fileFullPath) && !/\.html$/g.test(fileFullPath)) continue;
        console.log(fileFullPath);

    }
}
readdir();