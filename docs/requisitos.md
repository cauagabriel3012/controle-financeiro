# Requisitos da primeira versão

## Requisitos funcionais
- RF01: cadastrar contas.
- RF02: cadastrar categorias de receita e de despesa.
- RF03: lançar receitas e despesas.
- RF04: editar e excluir lançamentos.
- RF05: listar lançamentos filtrando por mês.
- RF06: mostrar o saldo e o resumo do mês por categoria.
- RF07: ordenar despesas por prioridade, de alta para baixa.

## Regras de negócio
- RN01: o valor do lançamento deve ser maior que zero.
- RN02: todo lançamento tem data, conta e categoria.
- RN03: a categoria deve ser do mesmo tipo do lançamento.
- RN04: conta com lançamentos não pode ser excluída.
- RN05: toda despesa tem prioridade alta, média ou baixa. O padrão é média.

## Critérios de aceite

### RF03: lançar despesa
- Dado uma conta com saldo de R$ 100, quando eu lançar uma despesa de R$ 30, então o saldo passa a ser R$ 70.
- Dado um valor igual a zero, quando eu tentar salvar, então o sistema recusa e mostra uma mensagem.

### RN04: excluir conta
- Dado uma conta com um lançamento, quando eu tentar excluí-la, então o sistema recusa e explica o motivo.

### RF05: listar por mês
- Dado um lançamento em novembro e outro em dezembro, quando eu filtrar dezembro, então aparece só o de dezembro.