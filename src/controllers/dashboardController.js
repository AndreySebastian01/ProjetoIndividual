var dashboardModel = require("../models/dashboardModel");

function emailValido(email) {
    return typeof email === "string"
        && email.length <= 254
        && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

function personagensFrequentes(req, res) {
    dashboardModel.buscarPersonagensFrequentes()
        .then(function (personagens) {
            res.status(200).json(personagens);
        })
        .catch(function (erro) {
            console.log(erro);
            res.status(500).json({ erro: erro.sqlMessage || "Erro ao consultar personagens frequentes." });
        });
}

async function indicadores(req, res) {
    var email = req.body && req.body.email;
    if (email !== undefined && email !== null && !emailValido(email)) {
        return res.status(400).json({ erro: "Formato de e-mail inválido." });
    }

    try {
        var usuarioIdentificado = typeof email === "string";
        var dadosUsuario = usuarioIdentificado
            ? await Promise.all([
                dashboardModel.buscarQuantidadeVsMedia(email.trim().toLowerCase()),
                dashboardModel.buscarMaiorCompatibilidade(email.trim().toLowerCase())
            ])
            : [null, null];
        var lados = await dashboardModel.buscarLadosMaisFrequentes();
        var estatisticas = dadosUsuario[0] && dadosUsuario[0][0];
        var maiorCompatibilidade = dadosUsuario[1] && dadosUsuario[1][0];
        var maiorQuantidadeLado = lados.length > 0 ? Number(lados[0].quantidade) : null;

        res.status(200).json({
            quizzes: estatisticas ? {
                quantidade: Number(estatisticas.qtd_usuario),
                media: estatisticas.media_quizzes === null
                    ? null
                    : Number(estatisticas.media_quizzes)
            } : null,
            maiorCompatibilidade: maiorCompatibilidade || null,
            ladoMaisComum: maiorQuantidadeLado === null ? null : {
                lados: lados
                    .filter(function (lado) {
                        return Number(lado.quantidade) === maiorQuantidadeLado;
                    })
                    .map(function (lado) {
                        return lado.lado;
                    }),
                quantidade: maiorQuantidadeLado
            }
        });
    } catch (erro) {
        console.log(erro);
        res.status(500).json({ erro: erro.sqlMessage || "Erro ao consultar os indicadores do dashboard." });
    }
}

module.exports = {
    personagensFrequentes,
    indicadores
};
