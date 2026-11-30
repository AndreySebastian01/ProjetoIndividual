var database = require("../database/config");

function buscarPersonagensFrequentes() {
    return database.executar(`
        SELECT p.id_personagem, p.nome, p.imagem_url,
               COUNT(r.id_resultado) AS quantidade
        FROM resultado r
        JOIN personagem p ON p.id_personagem = r.fk_personagem
        GROUP BY p.id_personagem, p.nome, p.imagem_url
        ORDER BY quantidade DESC, p.id_personagem ASC
        LIMIT 5;
    `);
}

function buscarQuantidadeVsMedia(email) {
    return database.executar(`
        SELECT
            (SELECT COUNT(*)
             FROM resultado r
             INNER JOIN usuario u ON u.id_usuario = r.fk_usuario
             WHERE u.email = ?) AS qtd_usuario,
            (SELECT AVG(qtd)
             FROM (
                 SELECT COUNT(*) AS qtd
                 FROM resultado
                 GROUP BY fk_usuario
             ) AS sub) AS media_quizzes;
    `, [email]);
}

function buscarMaiorCompatibilidade(email) {
    return database.executar(`
        SELECT p.nome, p.lado, r.compatibilidade, r.data_resultado
        FROM resultado r
        INNER JOIN usuario u ON u.id_usuario = r.fk_usuario
        INNER JOIN personagem p ON p.id_personagem = r.fk_personagem
        WHERE u.email = ?
        ORDER BY r.compatibilidade DESC, r.data_resultado DESC, r.id_resultado DESC
        LIMIT 1;
    `, [email]);
}

function buscarLadosMaisFrequentes() {
    return database.executar(`
        SELECT p.lado, COUNT(*) AS quantidade
        FROM resultado r
        INNER JOIN personagem p ON p.id_personagem = r.fk_personagem
        GROUP BY p.lado
        ORDER BY quantidade DESC, p.lado ASC;
    `);
}

module.exports = {
    buscarPersonagensFrequentes,
    buscarQuantidadeVsMedia,
    buscarMaiorCompatibilidade,
    buscarLadosMaisFrequentes
};
