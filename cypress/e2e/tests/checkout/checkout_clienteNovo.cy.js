/// <reference types="Cypress" />

const tresSegundos = 3000

describe('Fluxo Completo de compra desde a adição do produto até a finalização do mesmo', function () {

    beforeEach(function () {
        cy.abrirPaginaEbac()
    })

    it('Fluxo completo de compra para um cliente novo.', function () {

        // Localizando e selecionando produto escolhido
        cy.produto(4104).first().click()

        // Escolhendo especificações: Cor, tamanho e quantidade
        cy.wait(1000)
        cy.selecionarTamanho('L')
        cy.selecionarCor('White')
        cy.get('.plus').click()

        // Adicionando ao carrinho 
        cy.get('.single_add_to_cart_button.button.alt').click()

        // Entrando no carrinho de compras
        cy.get('#content > div.woocommerce-notices-wrapper > div > a').click()

        //validando o valor total
        cy.validarTotalDoCarrinho()

        //Preencher os formulário de Faturamento
        cy.get('.checkout-button.button.alt.wc-forward').click()
        cy.preencherFaturamento({
            nome: 'Mariana',
            sobrenome: 'Almeida',
            empresa: 'TechPlus',
            pais: 'Brasil',
            endereco1: 'Avenida Central 456',
            endereco2: 'Bloco B, Sala 204',
            cidade: 'Rio de Janeiro',
            estado: 'Rio de Janeiro',
            cep: '22030-001',
            telefone: '21988887777',
            email: 'mariaantonia08.almeida@example.com'
        })
        cy.get('.woocommerce-form__input.woocommerce-form__input-checkbox.input-checkbox').check()
        cy.get('#account_password').type('MinhaSenha123!')

        //Definir meio de pagamento e finalzar compra
        cy.validarResumoPedido()
        cy.aceitarTermos()
        cy.get('.btn.btn-primary.btn-outline.alt').click()

        //Validar se o pedido foi concluido 
        cy.get('.woocommerce-notice.woocommerce-notice--success.woocommerce-thankyou-order-received').should('contain', 'Obrigado. Seu pedido foi recebido.')

    })
})