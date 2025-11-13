export default class Validator {
  static validateUsername(username) {
    const rule1 = /^[a-zA-Z0-9_-]+$/;
    const rule2 = !/^[_-\d]/.test(username) && !/[_-\d]$/.test(username);
    const rule3 = !/\d{4,}/.test(username);

    return rule1.test(username) && rule2 && rule3;
  }
}
