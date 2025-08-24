/// <reference types="cypress" />


describe('example to-do app', () => {
    beforeEach(() => {
      cy.visit('https://www.laboratoriodetesting.com/')
    })
  
    it('Caso de prueba', () => {
        cy.get('.inline-block').click()
        cy.contains('Añadir al carrito').click()
        cy.get('[data-at="cart-opener"]').click()
        cy.get('.py-5 overflow-auto').should('contains.text', 'Bandas Elásticas de Resistencia')
     
    })
  })
  