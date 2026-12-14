<?php
declare(strict_types=1);

require_once __DIR__ . '/config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    jsonResponse(['message' => 'Método não permitido.'], 405);
}

$nome = trim((string) ($_POST['nome'] ?? ''));
$idade = filter_input(INPUT_POST, 'idade', FILTER_VALIDATE_INT);
$endereco = trim((string) ($_POST['endereco'] ?? ''));
$cidade = trim((string) ($_POST['cidade'] ?? ''));
$estado = trim((string) ($_POST['estado'] ?? ''));
$cep = trim((string) ($_POST['cep'] ?? ''));
$mensagem = trim((string) ($_POST['mensagem'] ?? ''));

if ($nome === '' || $idade === false || $idade < 1 || $idade > 18) {
    jsonResponse(['message' => 'Informe um nome válido e uma idade entre 1 e 18 anos.'], 422);
}

if ($endereco === '' || $cidade === '' || $estado === '' || $cep === '' || $mensagem === '') {
    jsonResponse(['message' => 'Todos os campos são obrigatórios.'], 422);
}

if (mb_strlen($nome) > 100 || mb_strlen($mensagem) > 3000) {
    jsonResponse(['message' => 'Nome ou mensagem excede o tamanho permitido.'], 422);
}

try {
    $pdo = getDatabaseConnection();
    $statement = $pdo->prepare(
        'INSERT INTO cartas
            (nome, idade, endereco, cidade, estado, cep, mensagem)
         VALUES
            (:nome, :idade, :endereco, :cidade, :estado, :cep, :mensagem)'
    );

    $statement->execute([
        ':nome' => $nome,
        ':idade' => $idade,
        ':endereco' => $endereco,
        ':cidade' => $cidade,
        ':estado' => $estado,
        ':cep' => $cep,
        ':mensagem' => $mensagem,
    ]);

    jsonResponse([
        'message' => 'Cartinha enviada com sucesso.',
        'id' => (int) $pdo->lastInsertId(),
    ], 201);
} catch (Throwable $error) {
    jsonResponse(['message' => 'Não foi possível salvar a cartinha no banco de dados.'], 500);
}
