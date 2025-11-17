Cypress.Commands.add('abrirPaginaEbac', function () {
  const baseUrl = 'http://lojaebac.ebaconline.art.br/'

  cy.visit(baseUrl)
  const toNumber = (value) =>
    parseFloat(value.replace(/[^\d,]/g, '').replace(',', '.'))

  //Seleciona o produto por código
  Cypress.Commands.add('produto', (id) => {
    cy.get(`[data-product-id="${id}"]`)
  })

  //Seleciona o tamanho do produto
  Cypress.Commands.add('selecionarTamanho', (tamanho) => {
    cy.get(`.button-variable-item-${tamanho}`)
      .should('be.visible')
      .click({ force: true })
  })

  //Seleciona cor do produto
  Cypress.Commands.add('selecionarCor', (cor) => {
    cy.get(`.button-variable-item-${cor}`)
      .should('be.visible')
      .click({ force: true })
  })

  //Validação valor total do carrinho
  Cypress.Commands.add('validarTotalDoCarrinho', () => {
    cy.get('.product-price .woocommerce-Price-amount')
      .invoke('text')
      .then((unitText) => {
        const unitValue = toNumber(unitText)
        cy.get('input.qty')
          .invoke('val')
          .then((qtyText) => {
            const quantity = Number(qtyText)
            cy.get('.product-subtotal .woocommerce-Price-amount')
              .invoke('text')
              .then((totalText) => {
                const totalValue = toNumber(totalText)
                expect(totalValue).to.eq(unitValue * quantity)
              })
          })
      })
  })

  //Preenchimento do formulário de faturamento
  Cypress.Commands.add('preencherFaturamento', (dados) => {
    cy.get('#billing_first_name').type(dados.nome)
    cy.get('#billing_last_name').type(dados.sobrenome)
    cy.get('#billing_company').type(dados.empresa)
    cy.get('#select2-billing_country-container').click()
    cy.get('.select2-search__field').type(`${dados.pais}{enter}`)
    cy.get('#billing_address_1').type(dados.endereco1)
    cy.get('#billing_address_2').type(dados.endereco2)
    cy.get('#billing_city').type(dados.cidade)
    cy.get('#select2-billing_state-container').click()
    cy.get('.select2-search__field').type(`${dados.estado}{enter}`)
    cy.get('#billing_postcode').type(dados.cep)
    cy.get('#billing_phone').type(dados.telefone)
    cy.get('#billing_email').type(dados.email)
  })

  //Selecionar o meio de pagamento
  Cypress.Commands.add('validarResumoPedido', () => {
    cy.get('.cart_item .product-name').should('exist')
    cy.get('.cart_item .product-quantity')
      .invoke('text')
      .then(text => {
        const qtd = parseInt(text.replace(/[^0-9]/g, ''))
        expect(qtd).to.be.greaterThan(0)
      })
    cy.get('.cart_item .product-total .woocommerce-Price-amount')
      .should('contain', 'R$')
    cy.get('.order-total .woocommerce-Price-amount')
      .should('contain', 'R$')
  })

  //Checkbox termos do contrato
  Cypress.Commands.add('aceitarTermos', () => {
    cy.get('#terms').then($el => {
      if ($el.is(':visible')) {
        cy.wrap($el).check().should('be.checked')
      } else {
        cy.get('label[for="terms"]').click()
        cy.get('#terms').should('be.checked')
      }
    })
  })

  //Informações de login 
  Cypress.Commands.add('loginCheckout', (usuario, senha, lembrar = true) => {
    cy.get('#username').type(usuario)
    cy.get('#password').type(senha)
    if (lembrar) {
      cy.get('#rememberme').check()
    }
  })

  //Abrir a página de login
  Cypress.Commands.add('abrirLoginIcone', () => {
    cy.get('i.icon-user-unfollow').parent().click()
  })

  //Criar Cadastro
  Cypress.Commands.add('registrarUsuario', (email, senha) => {
    cy.get('#reg_email').type(email)
    cy.get('#reg_password').type(senha)
    cy.get('input[name="register"]').click()
  })

  //Validação de entrada na conta
  Cypress.Commands.add('validarEntradaNaConta', () => {
    cy.get('.woocommerce-MyAccount-content')
      .should('contain', 'A partir do painel de controle de sua conta,')
  })
})