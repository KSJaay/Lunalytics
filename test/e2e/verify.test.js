import loginDetails from './setup/fixtures/login.json';

describe('Verify User', () => {
  const { email: ownerEmail, password: ownerPassword } = loginDetails.ownerUser;
  const { password } = loginDetails;

  it('approves a pending user from Admin Panel', () => {
    const username = `approve${Date.now()}`;
    const email = `${username}@lunalytics.xyz`;

    cy.apiRegister(email, username, password).its('status').should('eq', 200);
    cy.apiLogin(ownerEmail, ownerPassword);
    cy.openManageUsers();
    cy.get(`[id="accept-${username}"]`).click();

    cy.interceptApi('POST', '/user/access/approve', 'approveUser');
    cy.get('#manage-approve-button').click();
    cy.wait('@approveUser').its('response.statusCode').should('eq', 200);

    cy.clearCookies();
    cy.loginUser(email, password).its('response.statusCode').should('eq', 200);
    cy.location('pathname').should('eq', '/workspace/select');

    cy.apiLogin(ownerEmail, ownerPassword);
    cy.request('POST', '/api/user/access/decline', { email });
  });

  it('declines a pending user from Admin Panel', () => {
    const username = `decline${Date.now()}`;
    const email = `${username}@lunalytics.xyz`;

    cy.apiRegister(email, username, password).its('status').should('eq', 200);
    cy.apiLogin(ownerEmail, ownerPassword);
    cy.openManageUsers();
    cy.get(`[id="decline-${username}"]`).click();

    cy.interceptApi('POST', '/user/access/decline', 'declineUser');
    cy.get('#manage-decline-button').click();
    cy.wait('@declineUser').its('response.statusCode').should('eq', 200);

    cy.clearCookies();
    cy.visit('/login');
    cy.typeText('#email', email).clickOutside();
    cy.get('#auth-button').click();
    cy.equals('#auth-title', 'Enter details');
  });
});
