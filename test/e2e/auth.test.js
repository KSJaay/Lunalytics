import loginDetails from './setup/fixtures/login.json';

describe('Auth', () => {
  const { email, password } = loginDetails.ownerUser;

  context('Signin tests', () => {
    it('Signin with invalid email shows error', () => {
      cy.visit('/login');

      cy.typeText('[id="email"]', 'invalidemail.com').clickOutside();

      cy.equals('[id="error-email"]', 'Email is not valid.');
    });

    it('Signin with invalid password shows error', () => {
      cy.visit('/login');

      cy.typeText('[id="email"]', email).clickOutside();

      cy.get('[id="auth-button"]').click();

      cy.equals('[id="auth-title"]', 'Enter password');

      cy.typeText(
        '[id="password"]',
        loginDetails.incorrectPasswords[0].value
      ).clickOutside();

      cy.equals(
        '[id="error-password"]',
        'Password must contain at least one letter and one number or special character.'
      );
    });

    it('Signin with valid credentials and selecting a workspace opens home', () => {
      cy.apiLogin(email, password);
      cy.clearCookies();

      cy.loginUser(email, password).its('response.statusCode').should('eq', 200);
      cy.location('pathname').should('eq', '/workspace/select');
      cy.get('.workspace-select-item').first().click();
      cy.location('pathname').should('eq', '/home');
    });
  });

  context('Register tests', () => {
    const username = loginDetails.username + Date.now();
    const userEmail = username + '@lunalytics.xyz';

    it('Register with invalid email shows error', () => {
      cy.visit('/login');

      cy.typeText('[id="email"]', 'invalidemail.com').clickOutside();

      cy.equals('[id="error-email"]', 'Email is not valid.');
    });

    it('Register with a short email shows error', () => {
      cy.visit('/login');

      cy.typeText('[id="email"]', 'ab').clickOutside();

      cy.equals(
        '[id="error-email"]',
        'Email must be at least 3 characters long.'
      );
    });

    it('Register with valid email proceeds to details page', () => {
      cy.visit('/login');

      cy.typeText('[id="email"]', userEmail).clickOutside();

      cy.get('[id="auth-button"]').click();

      cy.equals('[id="auth-title"]', 'Enter details');
    });

    it('Register with invalid username shows error', () => {
      cy.visit('/login');

      cy.typeText('[id="email"]', userEmail).clickOutside();

      cy.get('[id="auth-button"]').click();

      cy.typeText('[id="username"]', 'ab').clickOutside();

      cy.equals(
        '[id="error-username"]',
        'Username must be at least 3 characters long.'
      );
    });

    it('Register with invalid password shows error', () => {
      cy.visit('/login');

      cy.typeText('[id="email"]', userEmail).clickOutside();
      cy.get('[id="auth-button"]').click();

      cy.typeText('[id="username"]', username).clickOutside();

      cy.typeText('[id="password"]', 'short').clickOutside();

      cy.equals(
        '[id="error-password"]',
        'Password must be at least 8 characters long.'
      );
    });

    it('Register with non-matching confirm password shows error', () => {
      cy.visit('/login');

      cy.typeText('[id="email"]', userEmail).clickOutside();
      cy.get('[id="auth-button"]').click();

      cy.typeText('[id="username"]', username).clickOutside();

      cy.typeText('[id="password"]', loginDetails.password).clickOutside();

      cy.typeText('[id="confirmPassword"]', 'differentpassword').clickOutside();

      cy.equals('[id="error-confirmPassword"]', 'Passwords do not match');
    });

    it('Register with valid details opens the verification page', () => {
      cy.registerUser(userEmail, username, loginDetails.password)
        .its('response.statusCode')
        .should('eq', 200);
      cy.location('pathname').should('eq', '/verify');

      cy.apiLogin(email, password);
      cy.request('POST', '/api/user/access/decline', { email: userEmail });
    });
  });
});
