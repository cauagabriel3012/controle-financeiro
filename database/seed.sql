SET client_encoding to 'UTF8';

INSERT INTO categorias (nome, tipo)
VALUES ('Salário', 'receita'), ('Alimentação', 'despesa');

INSERT INTO lancamentos (descricao, data, conta_id, categoria_id, valor_centavos)
VALUES
    ('Pagamento', '2026-12-05', 2,
        (SELECT id FROM categorias WHERE nome = 'Salário'), 200000),
    ('Mercado', '2026-12-10', 1,
        (SELECT id FROM categorias WHERE nome = 'Alimentação'), 15050);