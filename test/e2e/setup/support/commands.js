const API = (path) => `${Cypress.expose('apiBase') || '/api'}${path}`;
const WORKSPACE_ID_COOKIE = 'lunalytics_workspace_id';

Cypress.Commands.add('clickOutside', () => {
  return cy.get('body').click(0, 0);
});

Cypress.Commands.add('equals', (id, value) => {
  return cy.get(id).invoke('text').should('eq', value);
});

Cypress.Commands.add('typeText', (id, value) => {
  return cy.get(id).type(`${value}`);
});

Cypress.Commands.add('clearText', (id) => {
  return cy.get(id).clear();
});

Cypress.Commands.add('interceptApi', (method, path, alias) => {
  return cy.intercept(method, API(path)).as(alias);
});

Cypress.Commands.add('registerUser', (email, username, password) => {
  cy.interceptApi('POST', '/auth/register', 'registerUser');

  cy.visit('/login');

  cy.typeText('[id="email"]', email).clickOutside();

  cy.get('[id="auth-button"]').click();

  cy.typeText('[id="username"]', username).clickOutside();
  cy.typeText('[id="password"]', password).clickOutside();
  cy.typeText('[id="confirmPassword"]', password).clickOutside();

  cy.get('[id="auth-button"]').click();
  return cy.wait('@registerUser');
});

Cypress.Commands.add('loginUser', (email, password) => {
  cy.interceptApi('POST', '/auth/login', 'loginUser');

  cy.visit('/login');

  cy.typeText('[id="email"]', email).clickOutside();

  cy.get('[id="auth-button"]').click();

  cy.equals('[id="auth-title"]', 'Enter password');

  cy.typeText('[id="password"]', password).clickOutside();

  cy.get('[id="auth-button"]').click();
  return cy.wait('@loginUser');
});

Cypress.Commands.add('openManageUsers', () => {
  cy.visit('/home');
  cy.get('[id="nav-left-avatar-button"]').click();
  cy.contains('Admin Panel').should('be.visible').click();
  cy.contains('#manage-team', 'Manage Users').click();
});

Cypress.Commands.add('apiLogin', (email, password) => {
  cy.session(
    ['apiLogin', email],
    () => {
      cy.request({
        method: 'POST',
        url: API('/auth/login'),
        body: { email, password },
        failOnStatusCode: true,
      });

      cy.request('GET', API('/user/workspaces')).then(
        ({ body: workspaces }) => {
          expect(workspaces).to.be.an('array');
          if (workspaces.length) {
            expect(workspaces[0].id).to.be.a('string').and.not.be.empty;
            cy.setCookie(WORKSPACE_ID_COOKIE, workspaces[0].id);
          } else {
            cy.request('POST', API('/workspace/create'), {
              name: 'Test workspace',
            });
          }
        }
      );

      cy.getCookie(WORKSPACE_ID_COOKIE).should('exist');
    },
    {
      validate: () => {
        cy.request({
          method: 'GET',
          url: API('/workspace/members/@me'),
          failOnStatusCode: false,
        })
          .its('status')
          .should('eq', 200);
      },
      cacheAcrossSpecs: true,
    }
  );
});

Cypress.Commands.add('apiRegister', (email, username, password) => {
  return cy.request({
    method: 'POST',
    url: API('/auth/register'),
    body: { email, username, password, confirmPassword: password },
    failOnStatusCode: false,
  });
});

Cypress.Commands.add('apiLogout', () => {
  return cy.request({
    method: 'GET',
    url: API('/auth/logout'),
    failOnStatusCode: false,
  });
});

Cypress.Commands.add('seedMonitor', (monitor) => {
  return cy
    .request({
      method: 'POST',
      url: API('/monitor/add'),
      body: monitor,
      failOnStatusCode: false,
    })
    .then(({ status, body }) => {
      if (status >= 400) {
        Cypress.log({
          name: 'seedMonitor',
          message: `failed (${status}): ${JSON.stringify(body)}`,
        });
      }
      return body;
    });
});

Cypress.Commands.add('seedNotification', (notification) => {
  return cy.request({
    method: 'POST',
    url: API('/notification/create'),
    body: notification,
    failOnStatusCode: false,
  });
});

Cypress.Commands.add('seedIncident', (incident) => {
  return cy.request({
    method: 'POST',
    url: API('/incident/create'),
    body: incident,
    failOnStatusCode: false,
  });
});

Cypress.Commands.add('apiDeleteMonitor', (monitorId) => {
  return cy.request({
    method: 'GET',
    url: API('/monitor/delete'),
    qs: { monitorId },
  });
});

Cypress.Commands.add('apiDeleteNotification', (notificationId) => {
  return cy.request({
    method: 'GET',
    url: API('/notification/delete'),
    qs: { notificationId },
  });
});

Cypress.Commands.add('createMonitor', (details = {}) => {
  cy.get('[id="home-add-monitor-button"]').click();

  Object.keys(details).forEach((key) => {
    const value = details[key];
    const { id, value: elementValue, error, type, invalidValue } = value;

    if (invalidValue) {
      if (type === 'text' || type === 'textarea') {
        cy.typeText(id, invalidValue);
      }

      cy.get('[id="monitor-configure-submit-button"]').click();
      cy.get(error.id).should('be.visible');
      cy.equals(error.id, error.value);
    }

    if (type === 'click' || type === 'textarea') {
      cy.get(id).click();
    }

    if (elementValue) {
      if (type === 'text' || type === 'textarea') {
        cy.clearText(id);
        cy.typeText(id, elementValue);
      } else if (type === 'dropdown') {
        cy.get(id).click();
        cy.get(elementValue).click();
      }
    }
  });

  cy.interceptApi('POST', '/monitor/add', 'createMonitor');
  cy.get('[id="monitor-configure-submit-button"]').click();
  cy.wait('@createMonitor').its('response.statusCode').should('eq', 200);
});

Cypress.Commands.add('createNotification', (details = {}) => {
  cy.get('[id="add-notification-button"]').click();

  Object.keys(details).forEach((key) => {
    const value = details[key];
    const { id, type, value: elementValue, error, invalidValue } = value;

    if (invalidValue) {
      if (type === 'text') {
        cy.typeText(id, invalidValue).clickOutside();
      } else if (type === 'dropdown') {
        cy.get(id).click();
        cy.get(invalidValue).click();
      }

      cy.get('[id="notification-create-button"]').click();

      cy.get(error.id).scrollIntoView().should('be.visible');
      cy.equals(error.id, error.value);
    }

    if (elementValue) {
      if (type === 'text') {
        cy.clearText(id);
        cy.typeText(id, elementValue);
      } else if (type === 'dropdown') {
        cy.get(id).click();
        cy.get(elementValue).click();
      }
    }

    if (type === 'checkbox') {
      cy.get(id).click();
    }
  });

  cy.interceptApi('POST', '/notification/create', 'createNotification');
  cy.get('[id="notification-create-button"]').click();
  cy.wait('@createNotification').its('response.statusCode').should('eq', 201);
});

Cypress.Commands.add('editNotification', (details = {}) => {
  Object.keys(details).forEach((key) => {
    const value = details[key];
    const { id, type, value: elementValue, error, invalidValue } = value;

    if (invalidValue) {
      if (type === 'text') {
        cy.clearText(id);
        cy.typeText(id, invalidValue).clickOutside();
      } else if (type === 'dropdown') {
        cy.get(id).click();
        cy.get(invalidValue).click();
      }

      cy.get('[class="status-action-bar-container"]').should('be.visible');

      cy.get('[id="notification-edit-save-button"]').click();

      cy.get(error.id).scrollIntoView().should('be.visible');
      cy.equals(error.id, error.value);
    }

    if (elementValue) {
      if (type === 'text') {
        cy.clearText(id);
        cy.typeText(id, elementValue);
      } else if (type === 'dropdown') {
        cy.get(id).click();
        cy.get(elementValue).click();
      }
    }

    if (type === 'checkbox') {
      cy.get(id).click();
    }
  });

  cy.interceptApi('POST', '/notification/edit', 'editNotification');
  cy.get('[id="notification-edit-save-button"]').click();
  cy.wait('@editNotification').its('response.statusCode').should('eq', 200);

  cy.get('[class="status-action-bar-container"]').should('not.be.visible');
});

Cypress.Commands.add('deleteNotification', () => {
  cy.interceptApi('GET', '/notification/delete*', 'deleteNotification');
  cy.get(`[id="notification-header-delete-button"]`).click();
  cy.get('[id="notification-delete-confirm"]').click();
  cy.wait('@deleteNotification').its('response.statusCode').should('eq', 200);
  cy.get('#notification-header-delete-button').should('not.exist');
});
