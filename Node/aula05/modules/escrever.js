const fs = require('fs').promises;
module.exports = (caminho, dados) => {
    fs.writeFile(caminho, dados, {flag: 'w'});
}


//flag w apaga o texto anterior e escreve o atual
//encoding já por padrão utf8,então ele está aqui apenas como exemplo