/// <reference types="cypress" />

// Esconde logs de requisições XHR/Fetch no painel do Cypress
const app = window.top;
if (!app.document.head.querySelector('[data-hide-command-log-request]')) {
  const style = app.document.createElement('style');
  style.innerHTML = '.command-name-request, .command-name-xhr { display: none }';
  style.setAttribute('data-hide-command-log-request', '');
  app.document.head.appendChild(style);
}

//função login 

const login = (user, passoword) => {
    var usuario = '[data-test="username"]'
    var senha = '[data-test="password"]'
    cy.visit('https://www.saucedemo.com/')
    cy.get(usuario).type(user)
    cy.get(senha).type(passoword)
    cy.get('[data-test="login-button"]').click()
    cy.get('[data-test="inventory-item-name"]').should('be.visible')

}

describe('Funcionalidade: CARRINHO', () => {
    it('ID: CT-04 - ADICIONAR PRODUTO AO CARRINHO', () =>{
       login('standard_user', 'secret_sauce' )
       cy.contains('Sauce Labs Backpack').click()
       cy.get('[data-test="add-to-cart"]').click()
    })

    it('ID: CT-04 - CHECAR SE Sauce Labs Backpack ESTA NO CARRINHO ', () => {
        login('standard_user', 'secret_sauce')
        cy.contains('Sauce Labs Backpack').click()
        cy.get('[data-test="add-to-cart"]').click()
        cy.get('[data-test="shopping-cart-link"]').click()
        cy.contains('Sauce Labs Backpack')
        cy.get('[data-test="checkout"]').click()
    })
})

