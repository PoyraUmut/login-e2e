describe("Login Form E2E Tests", () => {

  beforeEach(() => {
    cy.visit("http://localhost:5173/");
  });

  it("Başarılı form doldurulduğunda success sayfasına gider", () => {
    cy.get('[data-cy="email-input"]').type("test@test.com");
    cy.get('[data-cy="password-input"]').type("Password1");
    cy.get('[data-cy="terms-checkbox"]').check();

    cy.get('[data-cy="login-button"]').should("not.be.disabled").click();

    cy.url().should("include", "/success");
    cy.get('[data-cy="success-title"]').should("exist");
  });

  it("Email yanlış girildiğinde hata mesajı ve disabled buton", () => {
    cy.get('[data-cy="email-input"]').type("yanlisemail");
    cy.get('[data-cy="password-input"]').type("Password1");
    cy.get('[data-cy="terms-checkbox"]').check();

    cy.get('[data-cy="error-messages"] p')
      .should("have.length", 1)
      .and("contain", "Geçerli bir email giriniz");

    cy.get('[data-cy="login-button"]').should("be.disabled");
  });

  it("Email ve password yanlışsa iki hata görünür", () => {
    cy.get('[data-cy="email-input"]').type("yanlis");
    cy.get('[data-cy="password-input"]').type("pass");
    cy.get('[data-cy="terms-checkbox"]').check();

    cy.get('[data-cy="error-messages"] p')
      .should("have.length", 2);

    cy.get('[data-cy="error-messages"]')
      .should("contain", "Şifre en az 8 karakterli");

    cy.get('[data-cy="login-button"]').should("be.disabled");
  });

  it("Email ve password doğru ama şartlar kabul edilmezse buton disabled", () => {
    cy.get('[data-cy="email-input"]').type("test@test.com");
    cy.get('[data-cy="password-input"]').type("Password1");

    cy.get('[data-cy="login-button"]').should("be.disabled");
  });

});
