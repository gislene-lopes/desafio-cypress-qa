/// <reference types="Cypress" />

const { should } = require("chai")
const tresSegundos = 3000

describe('Realizar a recuperacao de senha ', function () {
        beforeEach(function () {
        cy.abrirPaginaEbac()
    })

    it('Recuperar senha de um usuario existente ', function () {

        //Abrir a página de login
        cy.abrirLoginIcone()

        //Selecionar opção de refenir senha e preenchimento dos campos
        cy.contains('a', 'Lost your password?').click()
        cy.get('#user_login').click()
        cy.get('#user_login').type('usuario.automacao@samplemail.com')
        cy.get('.woocommerce-Button.button').click()

        //Validar mensagem de sucesso
        cy.get('.woocommerce-message').should('contain', 'O e-mail de redefinição de senha foi enviado.')
    })
})
