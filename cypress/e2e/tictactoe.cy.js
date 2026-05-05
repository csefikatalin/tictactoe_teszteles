describe('oldal létezése', () => {
  it('passes', () => {
    cy.visit('https://hrvthlevi.github.io/tictactoeJS--260326/')
  })
})


/* megjelenik-e az oldalon 9 db div? 
a tartalmuk üres? 
ha kattintok az egyikre belekerül x 
ha újra kattintok nem változik semmi? 
Ha kattintok egy másikra O kerül bele? 
Felváltva kattintok, felváltva kerülnek bele értékek?  */
describe('Játéktér megjelenése', () => {

  it('9 db .cella elemnek kell lennie', () => {
    cy.visit('https://hrvthlevi.github.io/tictactoeJS--260326/')
    cy.get('.elem').should('have.length', 9)

  })
  it('kattintás egy elemre először', () => {
    cy.visit('https://hrvthlevi.github.io/tictactoeJS--260326/')
    cy.get('.elem:nth-child(1)').click()
    cy.get('.elem:nth-child(1)').should('contain', 'X')
  })
  it('kattintás egy elemre, amiben már van jel', () => {
    cy.visit('https://hrvthlevi.github.io/tictactoeJS--260326/')
    cy.get('.elem:nth-child(1)').click()
    cy.get('.elem:nth-child(1)').should('contain', 'X')
    cy.get('.elem:nth-child(1)').click()
    cy.get('.elem:nth-child(1)').should('contain', 'X')
  })
  it('kattintás egymás után az elemekre', () => {
    cy.visit('https://hrvthlevi.github.io/tictactoeJS--260326/')
    for (let index = 0; index < 6; index++) {
      cy.get('.elem').eq(index).click()
      if (index % 2 == 0) {
        cy.get('.elem').eq(index).should('contain', 'X')
      } else {
        cy.get('.elem').eq(index).should('contain', 'O')
      }

    }
  })

  it('vízszintes győzelem X', () => {
    cy.visit('https://hrvthlevi.github.io/tictactoeJS--260326/')
    cy.get('.elem').eq(0).click()
    cy.get('.elem').eq(3).click()
    cy.get('.elem').eq(1).click()
    cy.get('.elem').eq(4).click()
    cy.get('.elem').eq(2).click()
    cy.get('.info').should('have.length', 1)
    cy.get(".info").should("contain", "X nyert!")

  })
   it('vízszintes győzelem O', () => {
    cy.visit('https://hrvthlevi.github.io/tictactoeJS--260326/')
    cy.get('.elem').eq(0).click()
    cy.get('.elem').eq(3).click()
    cy.get('.elem').eq(8).click()
    cy.get('.elem').eq(4).click()
    cy.get('.elem').eq(2).click()
    cy.get('.elem').eq(6).click()
    cy.get('.info').should('have.length', 1)
    cy.get(".info").should("contain", "O nyert!")

  })
})




/* győzelem ellenőrzés: 
kattintgass úgy, hogy X győzzön vízszintesen
kattintgass úgy, hogy O győzzön vízszintesen
kattintgass úgy, hogy X győzzön függőlegesen
kattintgass úgy, hogy O győzzön függőlegesen
kattintgass úgy, hogy X győzzön átlósan
kattintgass úgy, hogy O győzzön átlósan
legyen döntetlen
 */