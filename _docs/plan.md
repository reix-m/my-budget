# Household Budgeting MVP

A household can record income and expenses, track credit card purchases, and close the month with balances that match its account statements. The responsive web app runs online in a self-hosted instance for each household and uses Brazilian Portuguese and Brazilian reais (BRL).

## Access and accounts

- Each member signs in with a local username and password. Members of the same instance view and manage the same financial data.
- The server configuration controls whether member registration is open or closed. Access to financial data requires a valid session.
- The household can add bank accounts, wallets, or cash accounts with an owner, an opening balance, and a date to start tracking the account.

## Transactions

- Members manually record income received and expenses paid with an account, amount, effective date, and category. The household can create and rename simple categories.
- A transfer moves an amount between two accounts in one operation and appears on both account statements. Income and expense totals exclude transfers.
- The history shows who made each correction, when it was made, and the values before and after it. Financial corrections create compensating entries that preserve the original record.

## Credit cards and statements

- The household adds cards with a name and cardholder. Each card can have one statement per statement month. The due date is set when the statement is created.
- To record a credit card purchase in a single payment, a member enters a description, date, amount, and category, then selects an open statement. Members can correct items while the statement is open.
- The statement shows its purchases, total, and status (open or paid). While the statement is open, its total appears as a commitment and is excluded from account balances and actual spending.
- A member records full payment of a statement by selecting the account used to pay and entering the effective payment date. The payment debits the account once and recognizes the purchase amounts in their respective categories in the month of payment.
- A paid statement is locked for editing. If a payment was recorded by mistake, a member can reverse it. The reversal creates auditable compensating entries, reopens the statement, and corrects spending in the month of the original payment.
- A December statement with R$ 60 in groceries and R$ 40 in transportation, paid in January, produces one R$ 100 debit to the account and records the expenses in their respective categories in January.

## Monthly close

- The monthly view shows balances by account, income, expenses, and spending by category. The transaction list can be filtered by month and account.
- The household can set an overall spending limit for each month and see how much it has spent and how much remains. The remaining budget is calculated for each month using the actual expenses for that period.
- To validate the MVP, two members must be able to close a month with balances that match their account statements and check how much of the budget they used, including expenses from credit card statements paid that month.

## Installation and recovery

The installation uses Docker Compose and PostgreSQL. The instance creates periodic local backups. Verify that a backup can be restored in an isolated installation using sample accounts, statements, and ledger entries.

See the [architecture](architecture.md) for the chosen technologies and the [backlog](tasks.md) for the MVP deliverables.
