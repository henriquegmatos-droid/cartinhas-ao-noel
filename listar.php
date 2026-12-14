<?php
declare(strict_types=1);

require_once __DIR__ . '/config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    jsonResponse(['message' => 'Método não permitido.'], 405);
}

try {
    $pdo = getDatabaseConnection();
    $statement = $pdo->query(
        'SELECT id, nome, idade, cidade, estado, mensagem, criado_em
         FROM cartas
         ORDER BY criado_em DESC'
    );

    jsonResponse(['data' => $statement->fetchAll()]);
} catch (Throwable $error) {
    jsonResponse(['message' => 'Não foi possível consultar as cartas no banco de dados.'], 500);
}
