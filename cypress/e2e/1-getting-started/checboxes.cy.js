describe('ejemplo de cookies', () => {
    beforeEach(() => {
        cy.setCookie('__AUTH-TOKEN-APP', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6ImNlMzIwMDdmLTQyYzUtNGEyOC05YmU2LTFkM2FkYjQzZTNhMCIsImlhdCI6MTc1NjA2NTkxMCwiZXhwIjoxNzU4NjU3OTEwfQ.HHDfr2snJTNC-xRaV2dcpbDmauCPOciC8Y4STAW3-v8',
            {secure:true}
        )
        cy.visit('https://www.laboratoriodetesting.com/form-practice')
    })

    it('Caso de prueba', () => {
        cy.get('[data-at="practice-interests-manual"]').check()
        cy.get('[data-at="practice-interests-automation"]').check()
        cy.get('[data-at="practice-interests-manual"]').should('be.checked')
    
    })

    it('listas', () => {
        cy.get('[data-at="practice-country"]').select('Chile')
        cy.get('[data-at="practice-country"]').should('have.value', 'Chile')
    })

    it('manejo de radio buttons', () => {
        cy.get('#sch_Mañana').check()
        cy.get('#sch_Mañana').should('be.checked')

    })

    it ('Manejo de campos de textos', () => {
        cy.get('[data-at="practice-name"]').type('Ruthvelasquezbe@gmail.com')
        cy.get('[data-at="practice-pass"]').type('Coco2025.')

    })

    it ('Llenar form y enviar', () => {
        cy.get('[data-at="practice-name"]').type('Ruthvelasquezbe@gmail.com')
        cy.get('[data-at="practice-pass"]').type('Coco2025.')
        cy.get('[data-at="practice-interests-manual"]').check()
        cy.get('[data-at="practice-interests-automation"]').check()
        cy.get('[data-at="practice-country"]').select('Chile')
        cy.get('#sch_Mañana').check()
        cy.get('[data-at="practice-dateOfBirth"]').type('2020-10-01')
        //cy.get('.swal2-confirm').click()
        cy.get('[data-at="practice-submit"]').click()
    
    })

})