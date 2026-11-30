var database = require("../database/config");

function buscarUsuarioPorEmail(email) {
    return database.executar(
        "SELECT id_usuario FROM usuario WHERE email = ? LIMIT 1;",
        [email]
    );
}

function cadastrarUsuario(email) {
    return database.executar(
        "INSERT INTO usuario (email) VALUES (?);",
        [email]
    );
}

function inserirResultado(idUsuario, idPersonagem, compatibilidade, dimensoes) {
    return database.executar(
        `INSERT INTO personalidade
            (abertura, conscienciosidade, extroversao, amabilidade, neuroticismo)
         VALUES (?, ?, ?, ?, ?);`,
        [
            dimensoes.abertura,
            dimensoes.conscienciosidade,
            dimensoes.extroversao,
            dimensoes.amabilidade,
            dimensoes.neuroticismo
        ]
    ).then(resultadoPersonalidade => {
        const idPersonalidade = resultadoPersonalidade.insertId;

        return database.executar(
            `INSERT INTO resultado
                (fk_usuario, fk_personagem, fk_personalidade, compatibilidade)
             VALUES (?, ?, ?, ?);`,
            [
                idUsuario,
                idPersonagem,
                idPersonalidade,
                compatibilidade
            ]
        );
    });
}

module.exports = {
    buscarUsuarioPorEmail,
    cadastrarUsuario,
    inserirResultado
};
