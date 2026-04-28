/// <reference types="cypress" />

// Esconde logs de requisições XHR/Fetch no painel do Cypress
const app = window.top;
if (!app.document.head.querySelector('[data-hide-command-log-request]')) {
  const style = app.document.createElement('style');
  style.innerHTML = '.command-name-request, .command-name-xhr { display: none }';
  style.setAttribute('data-hide-command-log-request', '');
  app.document.head.appendChild(style);
}


describe('Funcionalidade: Login', () => {
  it('ID: CT- 01 - REALIZAR LOGIN COM SENHA NÃO VALIDA  ', () => {
    cy.visit('https://www.saucedemo.com/')
    cy.get('[data-test="username"]').type('standard_user')
    cy.get('[data-test="password"]').type('secret_sauce')
    cy.get('[data-test="login-button"]').click()
    cy.get('[data-test="inventory-item-name"]').should('be.visible')
    
  })

  it('ID: CT-02: REALIZAR LOGIN COM SENHA NÃO VALIDA  ', () => {
    cy.visit('https://www.saucedemo.com/')
    cy.get('[data-test="username"]').type('standard_user')
    cy.get('[data-test="password"]').type(' teste ')
    cy.get('[data-test="login-button"]').click()
    cy.get('[data-test="error"]').should('be.visible')
  })

  it('ID: CT- 03 - VALDIAR LOGIN COM CAMPOS VAZIOS ', () => {
    cy.visit('https://www.saucedemo.com/')
    cy.get('[data-test="login-button"]').click()
    cy.get('[data-test="error"]').should('be.visible')

  })
  

})