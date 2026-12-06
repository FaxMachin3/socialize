function required(name) {
    const value = process.env[name];
    if (!value || !value.trim()) throw new Error(`Missing required environment variable: ${name}`);
    return value;
}
const mongoURI = required('MONGODB_URI');
const jwtSecret = required('JWT_SECRET');
if (jwtSecret.length < 32) throw new Error('JWT_SECRET must contain at least 32 characters');
if (!/^mongodb(\+srv)?:\/\//.test(mongoURI)) throw new Error('MONGODB_URI must be a MongoDB URI');
module.exports = Object.freeze({ mongoURI, jwtSecret, githubToken: process.env.GITHUB_TOKEN || '' });
