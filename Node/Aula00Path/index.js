
const path = require('path');
//manipulador de caminhos
//torna o caminho compativel com qualquer sistema operacional como linux,windows,mac
//2 pontos volta uma pasta, ele entra na pasta que você escrever o nome
console.log(path.resolve(__dirname, '..', '..', 'Nody'))

// mostra o caminho absoluto de pastas até esse arquivo
//console.log(__dirname);
// mostra o caminho absoluto de pastas até esse arquivo incluindo o arquivo atual
//console.log(__filename);
