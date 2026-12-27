CREATE TABLE contas (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    nome VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE categorias (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    nome VARCHAR(50) NOT NULL,
    tipo VARCHAR(10) NOT NULL CHECK (tipo IN ('receita', 'despesa')),
    UNIQUE (nome, tipo)
);

CREATE TABLE lancamentos (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    descricao VARCHAR(100) NOT NULL,
    data DATE NOT NULL,
    conta_id INTEGER NOT NULL REFERENCES contas (id),
    categoria_id INTEGER NOT NULL REFERENCES categorias (id),
    valor_centavos INTEGER NOT NULL CHECK (valor_centavos > 0),
    prioridade VARCHAR(5) NOT NULL DEFAULT 'media'
        CHECK (prioridade IN ('alta', 'media', 'baixa'))
);