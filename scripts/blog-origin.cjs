// Proxy the published static files in both preview and production. Public
// redirects on the old host must never match this reserved prefix.
exports.blogOrigin = process.env.NODE_ENV === 'development'
    ? 'http://localhost:3001/blog'
    : 'https://blog.practicepapers.io/guide-content'
