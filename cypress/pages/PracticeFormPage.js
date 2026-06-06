class PracticeFormPage {
  visit() {
    cy.visit('https://demoqa.com/automation-practice-form');
  }

  setFirstName(name) {
    cy.get('#firstName').type(name);
  }

  setLastName(name) {
    cy.get('#lastName').type(name);
  }

  setEmail(email) {
    cy.get('#userEmail').type(email);
  }

  selectGender() {
    cy.get('#gender-radio-1').check({force: true});
  }

  setMobile(mobile) {
    cy.get('#userNumber').type(mobile);
  }

  setDateOfBirth() {
    cy.get('#dateOfBirthInput').click();
    cy.get('.react-datepicker__month-select').select('February');
    cy.get('.react-datepicker__year-select').select('1930');
    cy.get('.react-datepicker__day--028').not('.react-datepicker__day--outside-month').click();
  }

  setSubject(subject) {
    cy.get('#subjectsContainer input').type(subject);
    cy.wait(1000);
    cy.get('#subjectsContainer input').type('{enter}');
  }

  setHobbies() {
    cy.get('#hobbies-checkbox-3').check({force: true});
  }

  uploadPicture() {
    cy.get('#uploadPicture').selectFile('cypress/files/wp7442875.jpg', {force: true});
  }

  setAddress(address) {
    cy.get('#currentAddress').type(address, {force: true});
  }

  setState() {
    cy.get('#state').click();
    cy.contains('NCR').click();
  }

  setCity() {
    cy.get('#city').click();
    cy.contains('Delhi').click();
  }

  submit() {
    cy.get('#submit').click({force: true});
  }

  validateModal(label, value) {
    cy.get('.table-responsive tbody tr').contains('td', label)
      .siblings('td').should('contain.text', value);
  }
}

export default PracticeFormPage;