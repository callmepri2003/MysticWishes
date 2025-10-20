describe('Wishing Circle Flow', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('shows message input on load', () => {
    cy.get('[data-testid="wish-input"]').should('be.visible');
  });

  it('accepts a message and animates it into a star', () => {
    cy.get('[data-testid="wish-input"]').type('I hope for peace');
    cy.get('[data-testid="submit-wish"]').click();

    // animation triggers
    cy.get('[data-testid="ring-ripple"]').should('exist');

    // message fades out
    cy.get('[data-testid="wish-input"]').should('not.exist');

    // new star appears in the background
    cy.get('[data-testid="star-field"] [data-testid="star"]').should('have.length.greaterThan', 0);
  });

  it('persists and shows previous wishes as stars', () => {
    cy.reload();
    cy.get('[data-testid="star-field"] [data-testid="star"]').should('have.length.greaterThan', 0);
  });

  it('reveals message text when hovering over a star', () => {
    cy.get('[data-testid="star-field"] [data-testid="star"]').first().trigger('mouseover');
    cy.get('[data-testid="star-tooltip"]').should('be.visible');
  });
});
