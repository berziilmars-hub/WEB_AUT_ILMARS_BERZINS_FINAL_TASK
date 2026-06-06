import PracticeFormPage from '../pages/PracticeFormPage';

const form = new PracticeFormPage();

describe('Practice Form', () => {
  it('Should fill and submit the form', () => {
    form.visit();

    form.setFirstName('Janis');
    form.setLastName('Klava');
    form.setEmail('mail@mail.lv');
    form.selectGender();
    form.setMobile('1234567890');
    form.setDateOfBirth();
    form.setSubject('Economics');
    form.setHobbies();
    form.uploadPicture();
    form.setAddress('Bez adreses');
    form.setState();
    form.setCity();
    form.submit();

    form.validateModal('Student Name', 'Janis Klava');
    form.validateModal('Student Email', 'mail@mail.lv');
    form.validateModal('Gender', 'Male');
    form.validateModal('Mobile', '1234567890');
    form.validateModal('Date of Birth', '28 February,1930');
    form.validateModal('Subjects', 'Economics');
    form.validateModal('Hobbies', 'Music');
    form.validateModal('Picture', 'wp7442875.jpg');
    form.validateModal('Address', 'Bez adreses');
    form.validateModal('State and City', 'NCR Delhi');
  });
});