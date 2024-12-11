const mongoose = require('mongoose');
const supertest = require('supertest');
const app = require('../server'); // Express app
const { User } = require('../model/user');
const Token = require('../model/tokenModel');

const api = supertest(app);

describe('User API', () => {
    beforeAll(async () => {
        await User.deleteMany({});
        await Token.deleteMany({});
        await api.post('/user/sign-up').send({
            username: 'testuser',
            password: 'testpassword',
            email: 'testemail@example.com',
            phone: '1234567890',
            city: 'Test City',
            region: 'Test Region',
            fullName: 'Test User',
        });
    });

    afterAll(async () => {
        await User.deleteMany({});
        await mongoose.connection.close();
    });

    test('should login successfully with correct credentials', async () => {
        const response = await api
            .post('/user/login')
            .send({ username: 'testuser', password: 'testpassword' })
            .expect(200)
            .expect('Content-Type', /application\/json/);

        expect(response.body).toHaveProperty('username', 'testuser');
        expect(response.headers['set-cookie']).toBeDefined();
    });

    test('should return 400 if user not found', async () => {
        const response = await api
            .post('/user/login')
            .send({ username: 'nonexistentuser', password: 'testpassword' })
            .expect(400)
            .expect('Content-Type', /application\/json/);

        expect(response.body).toHaveProperty('error', 'User not found');
    });

    test('should return 403 if password is incorrect', async () => {
        const response = await api
            .post('/user/login')
            .send({ username: 'testuser', password: 'wrongpassword' })
            .expect(403)
            .expect('Content-Type', /application\/json/);

        expect(response.body).toHaveProperty('error', 'password or username incorrect');
    });

    test('should return user information after login', async () => {
        const res = await api
            .post('/user/login')
            .send({ username: 'testuser', password: 'testpassword' })
        
        if (res.headers["set-cookie"]) {
            cookies = res.headers["set-cookie"];  // Get access token from the response cookie
        } else {
            throw new Error("No cookies found in response");
        }

        const userResponse = await api
            .get('/user/getUserInfo')
            .set('Cookie', cookies)
            .send({ username: 'testuser' })
            .expect(200)
            .expect('Content-Type', /application\/json/);
        
        expect(userResponse.body).toHaveProperty('fullName', 'Test User');

    });

    test('should update user information', async () => {
        const res = await api
            .post('/user/login')
            .send({ username: 'testuser', password: 'testpassword' })
        
        if (res.headers["set-cookie"]) {
            cookies = res.headers["set-cookie"];  // Get access token from the response cookie
        } else {
            throw new Error("No cookies found in response");
        }

        const updateResponse = await api
            .post('/user/updateUser')
            .set('Cookie', cookies)
            .send({ 
                username: 'testuser',
                password: 'testpassword',
                email: 'testemail@example.com',
                phone: '1234567890',
                city: 'Test City',
                region: 'Test Region',
                fullName: 'Updated User',
            })
            .expect(200)
            .expect('Content-Type', /application\/json/);
    });
    
    test('should get user ID by username', async () => {
        const res = await api
            .post('/user/login')
            .send({ username: 'testuser', password: 'testpassword' })
        
        if (res.headers["set-cookie"]) {
            cookies = res.headers["set-cookie"];  // Get access token from the response cookie
        } else {
            throw new Error("No cookies found in response");
        }

        const idResponse = await api
            .post('/user/getUserID')
            .set('Cookie', cookies)
            .send({ username: 'testuser' })
            .expect(200)
            .expect('Content-Type', /application\/json/);

        expect(idResponse.body).toBeDefined();
    });

    test('should get logged in user', async () => {
        const res = await api
            .post('/user/login')
            .send({ username: 'testuser', password: 'testpassword' })

        if (res.headers["set-cookie"]) {
            cookies = res.headers["set-cookie"];  // Get access token from the response cookie
        } else {
            throw new Error("No cookies found in response");
        }

        const userResponse = await api
            .get('/user/whoami')
            .set('Cookie', cookies)
            .expect(200)
            .expect('Content-Type', /application\/json/);

        expect(userResponse.body).toHaveProperty('username', 'testuser');
    });

    test('should delete user information', async () => {
        const res = await api
            .post('/user/login')
            .send({ username: 'testuser', password: 'testpassword' })

        if (res.headers["set-cookie"]) {
            cookies = res.headers["set-cookie"];  // Get access token from the response cookie
        } else {
            throw new Error("No cookies found in response");
        }

        const deleteResponse = await api
            .post('/user/deleteUser')
            .set('Cookie', cookies)
            .send({ username: 'testuser' })
            .expect(200)
            .expect('Content-Type', /application\/json/);
        
        expect(deleteResponse.body).toBe('User deleted successfully');
    });
});
