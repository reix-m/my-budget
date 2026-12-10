# MVP de controle financeiro familiar

Uma família consegue registrar receitas e despesas, acompanhar compras no cartão e fechar o mês com saldos que batem com os extratos. A aplicação é web responsiva, funciona online em uma instalação própria por família e usa português brasileiro e reais (BRL).

## Acesso e contas

- Cada membro tem login local por usuário e senha. Os membros da instância consultam e gerenciam os mesmos dados financeiros.
- O cadastro de membros pode ser aberto ou fechado na configuração do servidor. O acesso aos dados exige uma sessão válida.
- A família cadastra contas bancárias, carteiras ou contas em espécie com titular, saldo inicial e data de início do controle.

## Movimentações

- Receitas recebidas e despesas pagas são cadastradas manualmente com conta, valor, data efetiva e uma categoria. A família pode criar e renomear categorias simples.
- Uma transferência movimenta o valor entre duas contas na mesma operação e aparece nos extratos de ambas. Os totais de receitas e despesas excluem transferências.
- O histórico mostra o autor, a data e os valores anteriores e posteriores de cada correção. Uma correção financeira gera lançamentos compensatórios que preservam o registro original.

## Cartões e faturas

- A família cadastra cartões com nome e titular. Cada cartão pode ter uma fatura por mês de referência, com vencimento informado ao criá-la.
- Ao registrar uma compra à vista no cartão, o membro informa descrição, data, valor e categoria e escolhe uma fatura em aberto. Pode corrigir os itens enquanto a fatura estiver em aberto.
- A fatura mostra as compras, o total e se está em aberto ou paga. Enquanto está em aberto, o total aparece como compromisso e fica fora do saldo e dos gastos realizados.
- O membro registra o pagamento integral da fatura informando a conta de saída e a data efetiva. O pagamento debita a conta uma vez e reconhece os valores nas categorias das compras, no mês do pagamento.
- A fatura paga fica bloqueada para edição. Se o pagamento foi registrado por engano, o membro pode desfazer o registro, gerando lançamentos compensatórios auditáveis, reabrindo a fatura e corrigindo os gastos do mês do pagamento original.
- Uma fatura de dezembro com R$ 60 de mercado e R$ 40 de transporte, paga em janeiro, gera um único débito de R$ 100 na conta e registra as despesas nas respectivas categorias de janeiro.

## Fechamento mensal

- A visão mensal mostra saldos por conta, receitas, despesas e gastos por categoria. A listagem de movimentações pode ser filtrada por mês e conta.
- A família pode definir um limite global de gastos por mês e consultar quanto foi gasto e quanto resta. O valor disponível é calculado por mês, com base nas despesas efetivadas desse período.
- Para validar o MVP, dois membros devem conseguir fechar um mês com saldos que batem com os extratos e conferir o consumo do orçamento, incluindo os gastos das faturas pagas no mês.

## Instalação e recuperação

A instalação usa Docker Compose e PostgreSQL. A instância gera backups locais periódicos, e a restauração em uma instalação isolada deve ser verificada com contas, faturas e lançamentos de exemplo.

Consulte [a arquitetura](architecture.md) para as tecnologias adotadas e [o backlog](tasks.md) para as entregas do MVP.
