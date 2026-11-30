var database = require("../database/config");

function listar() {
    return database.executar(`SELECT * FROM personagem ORDER BY id_personagem ASC;`);
}

function listarComPersonalidade() {
    return database.executar(`
        SELECT p.*, per.abertura, per.conscienciosidade, per.extroversao,
               per.amabilidade, per.neuroticismo
        FROM personagem p
        INNER JOIN personalidade per ON per.id_personalidade = p.fk_personalidade
        ORDER BY p.id_personagem ASC;
    `);
}

function buscarPorId(id) {
    return database.executar(`SELECT * FROM personagem WHERE id_personagem = ?; `, [id]);
}

module.exports = {
    listar,
    listarComPersonalidade,
    buscarPorId
};
