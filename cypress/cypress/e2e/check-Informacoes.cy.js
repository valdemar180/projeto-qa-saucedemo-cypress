/// <reference types="cypress" />

// Esconde logs de requisições XHR/Fetch no painel do Cypress
const app = window.top;
if (!app.document.head.querySelector('[data-hide-command-log-request]')) {
  const style = app.document.createElement('style');
  style.innerHTML = '.command-name-request, .command-name-xhr { display: none }';
  style.setAttribute('data-hide-command-log-request', '');
  app.document.head.appendChild(style);
}

//função login ---------------------------------------------------------------------------------------------

  const login = (user, passoword) =>{
    var campoUsuario = '[data-test="username"]'
    var camposenha = '[data-test="password"]'
    cy.visit('https://www.saucedemo.com/')
    cy.get(campoUsuario).type(user)
    cy.get(camposenha).type(passoword)
    cy.get('[data-test="login-button"]').click()
    cy.get('[data-test="inventory-item-name"]').should('be.visible')

  }

  // função Sauce Labs Backpack  ----------------------------------------------------------------------------------
 
  const carrinho = (user, passoword) =>{
    login(user, passoword)
    cy.contains('Sauce Labs Backpack').click()
    cy.get('[data-test="add-to-cart"]').click()
    cy.get('[data-test="shopping-cart-link"]').click()
    cy.contains('Sauce Labs Backpack')
    cy.get('[data-test="checkout"]').click()

  }

  //função preencher formulario de compra ------------------------------------------------------------------------

  const dados = (firstName, lastName ,postalCode) =>{
    carrinho('standard_user', 'secret_sauce')
    cy.get('[data-test="firstName"]').type(firstName)
    cy.get('[data-test="lastName"]').type(lastName)
    cy.get('[data-test="postalCode"]').type(postalCode)
    cy.get('[data-test="continue"]').click()
  }



// =============================================================================================================


describe('DADOS DE INFORMAÇÕES + FINALIZAR COMPRA', () => {
  it('ID: CT-06 - PREENCHER OS CAMPOS DE INFORMAÇÕES', () => {
    dados('valdemar', 'soares', '68524000')

  })

  it('ID: CT-07 - PROSEGUIR SEM PREENCHER OS CAMPOS', () =>{
    carrinho('standard_user', 'secret_sauce')
    
    cy.get('[data-test="continue"]').click()
    cy.get('[data-test="error"]').should('be.visible')

  })

  it('ID: CT-08 - REALIZANDO A COMPRA DO PRODUTO', () =>{
    dados('VALDEMAR', 'SOARES', '6852400')
    cy.contains('Sauce Labs Backpack').should('be.visible')
    cy.contains('Price Total').should('be.visible')
    cy.contains('29.99').should('be.visible')
    cy.contains('Total: $32.39').should('be.visible')
    cy.get('[data-test="finish"]').click()
    cy.contains('Thank you for your order!').should('be.visible')
    
  })

  

})