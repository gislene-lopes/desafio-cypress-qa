# 🛍️ [EBAC Shop] Projeto de Automação E2E com Cypress

## 📝 Descrição do Projeto

Este projeto consiste em uma suíte de **Testes de Ponta a Ponta (E2E)** desenvolvida para validar as funcionalidades críticas de uma aplicação de e-commerce (Loja Virtual), utilizando como alvo a plataforma de testes da EBAC.

O objetivo principal é garantir a estabilidade e a integridade dos fluxos de usuário mais importantes, como a jornada completa de compra e o gerenciamento de contas.

### 🎯 Features Automatizadas

A suíte de testes cobre os seguintes cenários de alto impacto:

1.  **Fluxo de Compra Completo:** Validação da jornada do cliente, desde a seleção do produto até a finalização do checkout.
2.  **Autenticação de Usuário:** Testes de sucesso e falha para as funcionalidades de **Login** e **Cadastro** de novos usuários.

## 🛠️ Tecnologias Utilizadas

O projeto é construído sobre o ecossistema Node.js e utiliza as seguintes ferramentas:

| Tecnologia | Versão | Descrição |
| :--- | :--- | :--- |
| **Cypress** | ^14.5.4 | Framework de testes de ponta a ponta. |
| **cypress-xpath** | ^2.0.1 | Plugin para utilizar seletores XPath nos testes. |
| **Chai** | ^5.1.2 | Biblioteca de asserções (integrada ao Cypress). |
| **Node.js / npm** | - | Ambiente de execução e gerenciador de pacotes. |

## ⚙️ Pré-requisitos

Para executar este projeto localmente, você precisa ter instalado:

*   **Node.js** (versão recomendada: LTS)
*   **npm** (gerenciador de pacotes do Node.js)

## 🚀 Instalação e Configuração

Siga os passos abaixo para configurar o ambiente de testes:

1.  **Clone o Repositório:**
    ```bash
    git clone https://github.com/gislene-lopes/automacao-cypress.git
    ```

2.  **Navegue até a Pasta do Projeto:**
    ```bash
    cd automacao-cypress
    ```

3.  **Instale as Dependências:**
    O comando abaixo instalará todas as dependências listadas no `package.json`, incluindo o Cypress.
    ```bash
    npm install
    ```

## ▶️ Como Executar os Testes

O projeto possui scripts de execução definidos no `package.json` para facilitar o uso.

| Comando | Descrição |
| :--- | :--- |
| `npm run cy:open` | Abre a interface gráfica do Cypress (Test Runner ) para execução interativa. |
| `npm run test` | Executa todos os testes em modo *headless* (terminal), ideal para CI/CD. |
| `npm run cy:open:mobile` | Abre a interface gráfica do Cypress com as dimensões de um dispositivo móvel (410x860). |
| `npm run test:mobile` | Executa todos os testes em modo *headless* com as dimensões de um dispositivo móvel. |

## 📂 Estrutura de Pastas

A estrutura principal do projeto segue o padrão do Cypress:

automacao-cypress/
├── cypress/
│   ├── e2e/             # Arquivos de especificação dos testes (.cy.js)
│   ├── fixtures/        # Dados de teste (massa de dados)
│   └── support/         # Comandos customizados e configurações globais
├── node_modules/        # Dependências do projeto
├── package.json         # Configurações e scripts
└── README.md            # Este arquivo


---
*Desenvolvido por Gislene Lopes*
*Projeto de Automação de Testes E2E*
