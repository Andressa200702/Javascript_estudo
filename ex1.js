//Crie vari´aveis nome e idade e imprima: "Nome: ...,
//Idade: ..." usando template string
console.log("=== Informações das meninas ===");
var dados= '{"name": "Carol", "idade": 43}';
var obejto = JSON.parse(dados);
console.log("Nome:" + obejto.name);
console.log("Idade:" +obejto.idade);

console.log("\n=== Informações das meninas ===");

const idade = 53;
const nome = "Ana";

console.log(`Nome: ${nome}`);
console.log(`Idade: ${idade}`);