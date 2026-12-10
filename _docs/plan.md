# Ferramenta de controle financeiro pessoal e familiar

**Especificação consolidada do projeto — 9 de dezembro de 2026**

Este documento reúne as 115 decisões do brainstorming. Os números identificam as decisões originais, agrupadas por assunto para facilitar a consulta. A decisão 116, sobre a organização definitiva da documentação, não foi respondida; este arquivo único atende ao pedido de exportação, sem pressupor uma escolha definitiva.

## 1. Visão do produto

- **D001 — Objetivo:** controle de receitas e despesas, planejamento de orçamentos e metas financeiras. Gestão patrimonial e investimentos não fazem parte do escopo definido.
- **D013 — Público:** casais e famílias, com gestão compartilhada.
- **D016 — Moeda:** exclusivamente real brasileiro (BRL).
- **D017 — Plataforma:** aplicação web responsiva para computadores e celulares.
- **D019 — Hospedagem:** self-hosted, com infraestrutura sob controle de quem hospeda.
- **D020 — Isolamento:** uma família por instância, com múltiplos usuários.
- **D099 — Idioma:** exclusivamente português brasileiro (pt-BR).
- **D106 — Conectividade:** funcionamento exclusivamente online, exigindo conexão com o servidor.

## 2. Contas, cartões e movimentações

- **D002 — Entrada de dados:** cadastro manual, importação de extratos e integração bancária via Open Finance.
- **D003 — Estrutura financeira:** múltiplas contas bancárias, carteiras, dinheiro em espécie e cartões de crédito, com saldos independentes, faturas, limites, parcelamentos e transferências.
- **D004 — Classificação:** categorias e subcategorias personalizáveis e tags transversais.
- **D008 — Regime de caixa:** receitas e despesas reconhecidas na data do recebimento ou pagamento efetivo.
- **D015 — Participação:** movimentações individuais ou compartilhadas, com divisão proporcional entre membros.
- **D028 — Categoria única:** cada movimentação possui uma única categoria, podendo ter múltiplas tags e divisão entre membros.
- **D033 — Saldo inicial:** cada conta possui saldo inicial e data de início do controle financeiro.
- **D034 — Divergências:** corrigir movimentações ou registrar ajustes de saldo auditáveis, sem classificá-los como receitas ou despesas.
- **D037 — Pagamentos parciais:** reconhecer apenas o valor efetivamente pago, mantendo o restante pendente.
- **D038 — Estornos e reembolsos:** vinculados à despesa original, reduzindo gastos da categoria correspondente.
- **D039 — Transferências:** confirmação de recebimento na conta de destino, sem impacto em receitas e despesas.
- **D041 — Exclusão e arquivamento:** contas, cartões e categorias sem movimentações vinculadas podem ser excluídos; caso contrário, apenas arquivados.
- **D042 — Filtros:** filtros avançados e combináveis por período, conta, categoria, tags, membros, valores, status, tipo e pesquisa textual.
- **D045 — Anexos:** associação manual de comprovantes, recibos e notas fiscais às movimentações.
- **D046 — Limites:** cálculo dinâmico dos limites utilizados e disponíveis de cartão e cheque especial, separados dos recursos próprios.
- **D048 — Titularidade:** cada conta e cartão possui um único membro titular, com visibilidade e gestão compartilhadas.
- **D049 — Divisão de despesas:** exclusivamente informativa, sem geração de dívidas ou acertos entre membros.

## 3. Cartões de crédito e faturas

- **D027 — Reconhecimento por parcela:** manter detalhamento de compras e parcelas futuras; reconhecer despesas no pagamento da respectiva fatura, conforme regime de caixa.
- **D040 — Parcelamento:** valores e vencimentos personalizáveis para cada parcela.
- **D052 — Conta de pagamento:** escolha livre da conta bancária a cada pagamento de fatura.
- **D053 — Ciclos:** dias padrão de fechamento e vencimento por cartão, ajustáveis individualmente em cada fatura.
- **D054 — Pagamento parcial:** distribuir proporcionalmente o valor pago entre as compras da fatura, preservando as respectivas categorias.
- **D055 — Fechamento:** faturas fechadas ficam bloqueadas para alterações, exigindo reabertura explícita.

### Regras derivadas das decisões

- A compra no cartão representa um compromisso futuro; o pagamento da fatura reconhece a despesa sem duplicar o impacto financeiro da compra.
- O valor reconhecido em cada pagamento parcial deve corresponder exatamente ao valor liquidado, usando o método de arredondamento definido em D084.
- Limite de crédito não constitui saldo próprio.

## 4. Agendamentos, recorrências e projeções

- **D005 — Planejamento futuro:** movimentações agendadas, recorrentes e projeção de fluxo de caixa.
- **D035 — Recorrências:** ocorrências geradas como pendentes e efetivadas mediante confirmação.
- **D036 — Vencimentos:** movimentações vencidas recebem status de atrasadas, preservando data prevista e data efetiva separadamente.
- **D043 — Projeção:** considerar compromissos futuros, estimativas de despesas variáveis com base no histórico e simulações hipotéticas.
- **D044 — Cenários:** criar, nomear, salvar e editar cenários, comparando-os entre si e com a projeção original sem alterar os registros reais.
- **D051 — Edição de recorrências:** alterar somente a ocorrência selecionada ou esta e todas as futuras, preservando as anteriores.

## 5. Orçamentos e metas

- **D006 — Orçamentos:** limites globais, por categoria, subcategoria ou tag, com períodos personalizáveis.
- **D007 — Metas:** valor-alvo, prazo, acompanhamento de progresso, reservas virtuais e cálculo de contribuições periódicas necessárias.
- **D029 — Períodos independentes:** valores não utilizados não são transferidos para períodos seguintes.
- **D030 — Sobreposição:** uma despesa afeta todos os orçamentos correspondentes, sem duplicar seu impacto no saldo financeiro.
- **D031 — Reservas:** uma meta pode receber reservas virtuais vinculadas a múltiplas contas financeiras.
- **D032 — Proteção preventiva:** alertar quando uma despesa comprometer valores reservados, sem impedir seu registro.
- **D047 — Titularidade:** todos os orçamentos e metas pertencem ao grupo familiar.

As reservas virtuais não representam transferências bancárias reais; distinguem recursos livres de recursos destinados a objetivos.

## 6. Relatórios, indicadores e notificações

- **D011 — Relatórios analíticos:** receitas, despesas, saldos, distribuição de gastos, comparação entre períodos, evolução dos gastos e desempenho dos orçamentos.
- **D012 — Alertas operacionais e preventivos:** vencimentos de faturas e contas, movimentações pendentes, limites de orçamento, saldo insuficiente previsto e metas atrasadas.
- **D056 — Canais:** central de notificações interna e notificações push pelo navegador.
- **D101 — Dashboard:** indicadores predefinidos que cada membro pode selecionar, ocultar e reorganizar.
- **D110 — Gráficos:** interativos, com consulta de valores, seleção de períodos, controle de séries e drill-down até as movimentações de origem.
- **D111 — Períodos:** calendário convencional, intervalos personalizados e ciclos financeiros personalizados, por exemplo, do dia 5 ao dia 4 do mês seguinte.

## 7. Importação, conciliação e integrações

- **D009 — Conciliação:** automática para correspondências de alta confiança, revisão de casos ambíguos, histórico e possibilidade de desfazer conciliações.
- **D010 — Categorização:** combinação de classificação manual, regras personalizáveis e IA; regras explícitas do usuário têm precedência sobre sugestões da IA.
- **D026 — Integrações:** módulos opcionais configuráveis, sem impedir o funcionamento das funcionalidades essenciais.
- **D050 — Regras:** ordem de prioridade configurável pelo usuário para conflitos entre regras de categorização.
- **D057 — Extratos:** importação OFX e CSV, com mapeamento flexível das colunas CSV e perfis reutilizáveis por instituição financeira.
- **D058 — Validação:** importar automaticamente registros válidos; solicitar revisão de inconsistências e possíveis duplicidades.
- **D059 — Open Finance:** sincronização periódica automática e atualização manual sob demanda.
- **D060 — Confiança da IA:** categorizar automaticamente quando houver alta confiança; solicitar confirmação nos demais casos, considerando correções anteriores e prioridade das regras manuais.
- **D061 — Processamento de IA:** APIs de provedores externos.
- **D062 — Privacidade da IA:** enviar somente os campos necessários à classificação, sem informações pessoais identificáveis.

## 8. Usuários, autenticação e segurança

- **D014 — Permissões:** todos os membros possuem acesso e gerenciamento integrais; não há papéis diferenciados na aplicação.
- **D021 — Autenticação:** local por usuário e senha, sem provedor externo obrigatório.
- **D022 — Cadastro:** aberto para pessoas com acesso à instância, sujeito ao controle D066.
- **D023 — Auditoria:** responsável, data, valores anteriores e posteriores das alterações e possibilidade de restauração.
- **D063 — Recuperação:** redefinição de senha por comando administrativo no servidor.
- **D064 — Segurança de login:** proteção contra tentativas excessivas e autenticação TOTP opcional por membro.
- **D065 — Sessões:** expiração automática, visualização de dispositivos conectados e revogação remota de sessões.
- **D066 — Controle de cadastro:** abertura e fechamento de novos cadastros por configuração do servidor.
- **D067 — Desativação:** impedir novos acessos preservando identidade, titularidade e histórico; exclusão definitiva somente quando não houver registros vinculados.
- **D094 — Segredos:** segredos de infraestrutura definidos externamente; credenciais de integrações gerenciadas pela interface e armazenadas de forma criptografada.

## 9. Exportação, backup e implantação

- **D018 — Portabilidade:** exportar movimentações em CSV e Excel, relatórios em PDF e dados completos em JSON, permitindo restauração ou migração.
- **D024 — Backups:** automáticos e periódicos, armazenados localmente no servidor. Esta decisão substitui a escolha inicial por backups exclusivamente manuais.
- **D068 — Instalação:** Docker Compose para aplicação, banco de dados e demais serviços necessários.
- **D069 — Acesso:** rede local ou remoto conforme a infraestrutura, com HTTPS para acesso externo.
- **D091 — Monitoramento:** logs estruturados, verificações de saúde, métricas de desempenho e acompanhamento de tarefas em segundo plano.
- **D092 — Atualizações:** atualização manual das imagens Docker, com backup preventivo e migrations automatizadas.
- **D093 — Anexos:** arquivos em volume persistente Docker, metadados no PostgreSQL e inclusão nos backups automáticos.

## 10. Arquitetura e stack do backend

- **D070 — Arquitetura:** monólito modular, com limites claros e responsabilidades independentes entre módulos.
- **D071 — Banco de dados:** PostgreSQL.
- **D075 — Comunicação frontend/backend:** frontend e backend separados por API REST.
- **D076 — Backend:** TypeScript e NestJS.
- **D078 — Persistência:** Drizzle ORM para acesso ao PostgreSQL e gerenciamento de migrations.
- **D079 — Tarefas assíncronas:** filas persistentes no PostgreSQL, com novas tentativas e recuperação de falhas.
- **D080 — Repositório:** monorepo simples com pnpm Workspaces, compartilhando tipos, contratos e configurações.
- **D081 — Arquitetura interna:** Clean Architecture com DDD pragmático, separando domínio, aplicação e infraestrutura.
- **D082 — Testes:** unitários e de integração, priorizando regras de negócio, transações e integridade financeira. E2E não foi selecionado como requisito.
- **D086 — Contrato de API:** abordagem contract-first com OpenAPI e geração automática do cliente TypeScript.
- **D087 — Comunicação interna:** serviços públicos para operações síncronas e eventos de domínio para efeitos secundários.
- **D088 — Eventos confiáveis:** Transactional Outbox, persistindo eventos na mesma transação das operações de negócio.
- **D089 — Idempotência:** todas as operações de escrita e o processamento de eventos.
- **D090 — Concorrência:** controle otimista por versionamento, com bloqueios transacionais quando necessários à integridade financeira.

## 11. Modelo financeiro e integridade dos dados

- **D072 — Contabilidade:** partidas dobradas internamente, com interface que abstrai conceitos contábeis.
- **D073 — Saldos:** lançamentos contábeis como fonte da verdade; saldos derivados persistidos e reconstruíveis.
- **D074 — Imutabilidade:** lançamentos efetivados não são editados ou excluídos diretamente; edições e exclusões na interface geram lançamentos compensatórios.
- **D083 — Valores monetários:** armazenamento em centavos inteiros; precisão decimal nos cálculos proporcionais e percentuais.
- **D084 — Arredondamento:** método do maior resto, com critério determinístico de desempate.
- **D085 — Datas:** fuso horário configurável por instância, instantes em UTC e datas financeiras independentes de fuso horário.

### Invariantes decorrentes das decisões

- Débitos e créditos de cada operação contábil devem permanecer equilibrados.
- A soma das parcelas e das divisões proporcionais deve preservar o valor total em centavos.
- Saldos derivados devem poder ser reconstruídos a partir dos lançamentos.
- Agendamentos e projeções não devem alterar o saldo efetivo antes da liquidação.
- Transferências internas não constituem receitas ou despesas.
- Correções e restaurações de operações efetivadas devem respeitar a imutabilidade contábil.

## 12. Stack do frontend

- **D077 — Base:** React, Vite e TypeScript.
- **D095 — Estado:** TanStack Query para estado do servidor e Zustand para estado global do cliente.
- **D096 — Componentes:** shadcn/ui e Tailwind CSS.
- **D097 — Formulários:** React Hook Form com esquemas de validação derivados do OpenAPI e validações específicas de interface.
- **D098 — Navegação:** TanStack Router, rotas tipadas e protegidas, filtros representados na URL.
- **D113 — Tempo real:** Server-Sent Events (SSE) para comunicar alterações entre membros e invalidar consultas do TanStack Query.

## 13. Experiência de uso

- **D100 — Interface:** dashboard resumido e telas específicas para gerenciamento e análises detalhadas.
- **D102 — Temas:** claro, escuro ou preferência do sistema, por usuário.
- **D103 — Navegação adaptativa:** menu lateral no desktop; navegação inferior e menu complementar no celular.
- **D104 — Cadastro:** formulário rápido para operações cotidianas e completo para movimentações complexas.
- **D105 — Operações em massa:** edição de categorias, tags e membros, confirmação, cancelamento e exclusão coletiva, respeitando regras de negócio e auditoria.
- **D107 — Acessibilidade:** contraste adequado, legibilidade, semântica, navegação por teclado, leitores de tela e indicadores de foco.
- **D108 — Onboarding:** configuração inicial guiada e opcional de contas, saldos iniciais e categorias.
- **D109 — Categorias iniciais:** modelo opcional de categorias e subcategorias padrão, permitindo começar com estrutura vazia.
- **D112 — Busca global:** pesquisa de movimentações, contas, categorias, metas e orçamentos, atalhos de teclado e paleta de comandos para navegação e ações rápidas.
- **D114 — Preferências:** preferências pessoais sincronizadas no servidor; configurações específicas do dispositivo armazenadas localmente.

## 14. Estratégia de desenvolvimento

- **D025 — Entregas:** desenvolvimento incremental, com evolução progressiva do escopo.
- **D115 — Unidade de entrega:** fluxos de negócio completos, atravessando os módulos necessários, em vez de entregar camadas técnicas isoladamente.

## 15. Roadmap sugerido (não aprovado)

A ordem abaixo é uma proposta de organização das entregas, não uma decisão já tomada no brainstorming. Cada etapa deve produzir fluxos utilizáveis de ponta a ponta.

| Etapa | Fluxos principais |
| --- | --- |
| 1. Fundação | Instalação, autenticação, cadastro familiar, configuração inicial, contas, categorias, saldo inicial e registro de receitas e despesas com contabilidade e auditoria. |
| 2. Operações financeiras | Transferências, pagamentos parciais, ajustes, estornos, recorrências, vencimentos, cartões, parcelas e faturas. |
| 3. Planejamento | Orçamentos sobrepostos, metas, reservas virtuais, projeções e cenários. |
| 4. Análise e colaboração | Relatórios, dashboard, filtros, gráficos, notificações, operações em massa e atualização em tempo real. |
| 5. Integrações | Importação de extratos, perfis, conciliação, regras automáticas, Open Finance e IA. |
| 6. Consolidação | Portabilidade, aprimoramento da experiência, testes e validação operacional. |

Segurança, integridade contábil, testes, backups e observabilidade devem ser introduzidos desde as primeiras entregas conforme a necessidade, não adiados para a etapa final.

## 16. Pontos em aberto para especificação detalhada

Os seguintes detalhes não foram decididos explicitamente. Não constituem novas escolhas aprovadas.

- Provedor de Open Finance, custos, consentimentos, requisitos de acesso e viabilidade em instalações self-hosted.
- Provedor e modelo de IA, critérios de confiança, revisão e tratamento de dados identificáveis nas descrições.
- Biblioteca de filas PostgreSQL, biblioteca decimal, geradores OpenAPI e biblioteca de gráficos.
- Plano de contas interno e lançamentos de exemplo para cada operação; tratamento contábil de compromissos de cartão, transferências em trânsito e estornos em períodos posteriores.
- Tratamento de reabertura de faturas já pagas, pagamentos excedentes, juros e multas.
- Critério exato de desempate no maior resto; alocação cumulativa de pagamentos parciais.
- Frequência, retenção, criptografia e procedimento de restauração dos backups; armazenamento local não protege por si só contra perda do servidor.
- Política de cadastro inicial seguro: cadastro aberto e acesso integral implicam que qualquer pessoa admitida pode consultar os dados familiares.
- Expiração de sessões, recuperação de TOTP, revogação de sessões na desativação e política de senhas.
- Limites e validação de anexos, política de logs sem dados sensíveis, armazenamento e rotação de chaves de criptografia.
- Método de estimativa histórica, horizonte das projeções, indicadores exatos dos relatórios e definição de alertas.
- Estratégia de testes, desempenho esperado, critérios de aceite detalhados e organização definitiva da documentação (D116).

## 17. Rastreabilidade

As decisões D001 a D115 estão registradas neste documento. A revisão de D024 para backups automáticos prevalece sobre a escolha inicial. As invariantes são explicitações das escolhas existentes; o roadmap e os pontos em aberto são propostas de organização e detalhamento, não decisões adicionais aprovadas.
