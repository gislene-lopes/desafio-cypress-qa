/// <reference types="Cypress" />

const { should } = require("chai")

const tresSegundos = 3000

describe('Realizar o cadastro de um novo cliente através da tela de cadastro', function () {

        beforeEach(function () {
        cy.abrirPaginaEbac()
    })

    it('Realizando um novo cadastro', function () {

        //Abrir a página de login
        cy.abrirLoginIcone()

        //Preencher dados e realizar o cadastro
        cy.registrarUsuario('usuario05.automacao@samplemail.com', 'MinhaSenha456')

        //Validando se o usuarui foi criado
        cy.validarEntradaNaConta()
    })

})
