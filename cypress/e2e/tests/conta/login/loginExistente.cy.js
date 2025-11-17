/// <reference types="Cypress" />

const { should } = require("chai")

const tresSegundos = 3000
const elementoLogin = 'input[type="submit"][name="login"]'

describe('Realizar Login', function () {

    beforeEach(function () {
        cy.abrirPaginaEbac()
    })

    it('Realizando login de uma conta existente COM o checkbox remember me', function () {

        //Abrir a página de login
        cy.abrirLoginIcone()

        //Preencher dados e realizar o login
        cy.loginCheckout('testecapivara@teste.com', 'MinhaSenha456')
        cy.get(elementoLogin).click()

        //Validando se o usuarIO foi criado
        cy.validarEntradaNaConta()
    })

    it('Realizando login de uma conta existente SEM o checkbox remember me', function () {

        //Abrir a página de login
        cy.abrirLoginIcone()

        //Preencher dados e realizar o login
        cy.loginCheckout('testecapivara@teste.com', 'MinhaSenha456', false)
        cy.get(elementoLogin).click()

        //Validando se o usuaruio foi criado
        cy.validarEntradaNaConta()
    })
})
