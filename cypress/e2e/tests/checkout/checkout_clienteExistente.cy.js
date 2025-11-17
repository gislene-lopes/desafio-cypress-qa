/// <reference types="Cypress" />

const tresSegundos = 3000

describe('Fluxo Completo de compra desde a adição do produto até a finalização do mesmo', function () {

    beforeEach(function () {
        cy.abrirPaginaEbac()
    })

    it('Fluxo completo de compra para um cliente existente', function () {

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

        //Finalizando a compra e Fazendo o Login
        cy.get('.checkout-button.button.alt.wc-forward').click()
        cy.get('a.showlogin').click()
        cy.loginCheckout('mariana.almeida@example.com', 'MinhaSenha123!')
        cy.get('.woocommerce-button.button.woocommerce-form-login__submit').click()

        //Definir meio de pagamento e finalzar compra
        cy.validarResumoPedido()
        cy.aceitarTermos()
        cy.get('.btn.btn-primary.btn-outline.alt').click()

        //Validar se o pedido foi concluido 
        cy.get('.woocommerce-notice.woocommerce-notice--success.woocommerce-thankyou-order-received').should('contain', 'Obrigado. Seu pedido foi recebido.')

    })
})