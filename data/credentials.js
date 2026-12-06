export const validUser = { username: 'tomsmith', password: 'SuperSecretPassword!' };
export const invalidUser = {username: 'wrong user', password: 'wrong password'};

export const invalidLoginCases = [
    {name: 'Wrong Password', username: 'tomsmith', password: 'wrong password', expected: 'Your password is invalid!'},
    {name: 'Wrong Username', username: 'Wrong user', password: 'SuperSecretPassword!', expected: 'Your username is invalid!'},
    {name: 'Both Empty', username: '', password: '', expected: 'Your username is invalid!'}
];