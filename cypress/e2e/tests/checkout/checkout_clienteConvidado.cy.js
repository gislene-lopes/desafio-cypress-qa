/// <reference types="Cypress" />

const tresSegundos = 3000

describe('Fluxo Completo de compra desde a adição do produto até a finalização do mesmo', function () {

  beforeEach(function () {
    cy.abrirPaginaEbac()
  })

  it('Fluxo completo de compra para um cliente sem cadastro', function () {

    // Localizando e selecionando produto escolhido
    cy.produto(4003).first().click()

    // Escolhendo especificações: Cor, tamanho e quantidade
    cy.wait(1000)
    cy.selecionarTamanho('M')
    cy.selecionarCor('Green')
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
      nome: 'João',
      sobrenome: 'Silva',
      empresa: 'EBAC',
      pais: 'Brasil',
      endereco1: 'Rua Teste 123',
      endereco2: 'Apto 12',
      cidade: 'São Paulo',
      estado: 'São Paulo',
      cep: '01000-000',
      telefone: '11999999999',
      email: 'teste@teste.com'
    })

    //Definir meio de pagamento e finalzar compra
    cy.validarResumoPedido()
    cy.aceitarTermos()
    cy.get('.btn.btn-primary.btn-outline.alt').click()

    //Validar se o pedido foi concluido 
    cy.get('.woocommerce-notice.woocommerce-notice--success.woocommerce-thankyou-order-received').should('contain', 'Obrigado. Seu pedido foi recebido.')
  })
})