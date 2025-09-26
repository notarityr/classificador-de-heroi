const readline = require("readline");

// cria a interface do usuário para entrada e saída:
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// guarda o nome do herói e os pontos de experiência:
rl.question("Digite o nome do herói: ", (nomeDoHeroi) => {
rl.question("Digite os pontos de experiência do herói: ", (pontosDeExperiencia) => {

        // converte a entrada de pontos de experiência para nível:
        if (pontosDeExperiencia <= 1000) {
            console.log("O " + nomeDoHeroi + " está no nível Ferro!");

        } else if (pontosDeExperiencia > 1001 && pontosDeExperiencia <= 2000) {
            console.log("O " + nomeDoHeroi + " está no nível Bronze!");

        } else if (pontosDeExperiencia > 2001 && pontosDeExperiencia <= 5000) {
            console.log("O " + nomeDoHeroi + " está no nível Prata!");
            
        } else if (pontosDeExperiencia > 5001 && pontosDeExperiencia <= 7000) {
            console.log("O " + nomeDoHeroi + " está no nível Ouro!");
            
        } else if (pontosDeExperiencia > 7001 && pontosDeExperiencia <= 8000) {
            console.log("O " + nomeDoHeroi + " está no nível Platina!");
            
        } else if (pontosDeExperiencia > 8001 && pontosDeExperiencia <= 9000) {
            console.log("O " + nomeDoHeroi + " está no nível Ascendete!");

        } else if (pontosDeExperiencia > 9001 && pontosDeExperiencia <= 10000) {
            console.log("O " + nomeDoHeroi + " está no nível Imortal!");

        } else if (pontosDeExperiencia > 10000) {
            console.log("O " + nomeDoHeroi + " está no nível Radiante!");
        // tratamento para entradas inválidas, ex: 123t43x, vazio, etc.
        } else {
            console.log("Entrada inválida. Por favor, insira um número válido de pontos de experiência.");
        }
        // fecha a interface de entrada e saída para nova execução no Terminal.
            rl.close(); 
    
    });
});