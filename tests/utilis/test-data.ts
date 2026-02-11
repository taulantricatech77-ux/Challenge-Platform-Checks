export function generateUser() {

    const randomNum = Math.floor(Math.random() * 100000);

    return {
        firstName: 'Test',
        lastName: 'User',
        email: `testuser${randomNum}@gmail.com`,
        password: 'Password123!'
    }
    
}