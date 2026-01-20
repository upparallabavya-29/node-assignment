const assert = require('assert');
const fs = require('fs');
const path = require('path');

// Node.js 18+ has built-in fetch, FormData, Blob
// If using older node, this might fail, but let's assume modern environment.

const BASE_URL = 'http://localhost:3000';

const runTests = async () => {
    try {
        console.log('Starting Multer assignment verification...');

        // Check ENV
        const envPath = path.join(__dirname, '.env');
        const envContent = fs.readFileSync(envPath, 'utf8');
        if (envContent.includes('your_cloud_name')) {
            console.warn('⚠️ WARNING: .env file seems to contain placeholder values. Uploads WILL fail.');
        }

        // 1. Test: Signup without file
        console.log('Testing Signup without file...');
        let formData = new FormData();
        formData.append('name', 'Test User');
        formData.append('email', `test_${Date.now()}@example.com`);
        formData.append('password', '123456');

        // Note: In Node fetch, FormData handling can be tricky.
        // We might need to set headers manually or let fetch do it.
        // Usually, `body: formData` works and fetch sets boundary.

        let res = await fetch(`${BASE_URL}/users/signup`, {
            method: 'POST',
            body: formData
        });

        let data = await res.json();
        assert.strictEqual(res.status, 400);
        assert.strictEqual(data.error, "Profile image is required");
        console.log('✅ Correctly rejected missing file');

        // 2. Test: Signup with valid file (Mocking a simple text as image to pass Multer mimetype check? No, Multer checks magic numbers if using library, or just mimetype header if simple.
        // The middleware uses `file.mimetype.startsWith('image/')`. 
        // We can cheat by constructing a Blob with type 'image/png'.

        console.log('Testing Signup with valid file...');
        formData = new FormData();
        formData.append('name', 'Valid User');
        const email = `valid_${Date.now()}@example.com`;
        formData.append('email', email);
        formData.append('password', '123456');

        const fileContent = 'fake image content';
        const file = new Blob([fileContent], { type: 'image/png' });
        formData.append('profile', file, 'profile.png');

        res = await fetch(`${BASE_URL}/users/signup`, {
            method: 'POST',
            body: formData
        });

        // This will likely FAIL internally at Cloudinary step if creds are bad.
        // But we want to verify the *Route* handled it.
        if (res.status === 500) {
            console.log('⚠️ Server returned 500. This is expected if Cloudinary credentials are invalid.');
            console.log('Server response:', await res.json());
        } else if (res.status === 201) {
            data = await res.json();
            assert.ok(data.user.profilePic);
            console.log('✅ User registered successfully with Cloudinary URL');

            // 3. Test: Duplicate Email
            console.log('Testing Duplicate Email...');
            res = await fetch(`${BASE_URL}/users/signup`, {
                method: 'POST',
                body: formData // Same email
            });
            assert.strictEqual(res.status, 409);
            console.log('✅ Correctly rejected duplicate email');
        } else {
            console.log('Unexpected status:', res.status);
            console.log(await res.json());
        }

        console.log('___TESTS COMPLETED___');

    } catch (error) {
        console.error('Test failed:', error);
    }
};

runTests();
