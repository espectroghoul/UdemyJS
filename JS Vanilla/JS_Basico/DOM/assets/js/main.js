// hierarquia do DOM
// 1° window
// 2° document
// ex: window.document
// em document é onde fica todo o código html
const elementos = [
    {tag: 'p', texto: 'Qualquer texto que você quiser.'},
    {tag: 'div', texto: 'Frase 2'},
    {tag: 'section', texto: 'Frase 3'},
    {tag: 'footer', texto: 'Frase 4'},
];

const container = document.querySelector('.container');
const div = document.createElement('div');

for (let i = 0; i < elementos.length; i++) {
    // console.log(elementos[i].tag);
    let {tag, texto} = elementos[i];
    let tagCriada = document.createElement(tag);
    let textoCriado = document.createTextNode(texto);
    //tagCriada.innerHTML = texto;
    //tagCriada.innerText = texto; // usado quando é apenas texto a ser colocado dentro da tag
    tagCriada.appendChild(textoCriado);
    div.appendChild(tagCriada);
}
container.appendChild(div);