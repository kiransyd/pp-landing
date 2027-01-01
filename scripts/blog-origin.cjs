// The migration branch can be tested before the public origin changes.
// Never serve a preview build to production visitors.
const paired = process.env.VERCEL_ENV === 'preview'
    && process.env.VERCEL_GIT_COMMIT_REF === 'feat/blog-subdirectory'
    && process.env.NODE_ENV !== 'development'

// The other project's login cookie belongs to its own preview host. Let
// the browser handle sign-in there, without proxying credentials.
const previewHost = paired
    ? 'https://pp-blog-git-feat-blog-subdirectory-kirans-projects-a012f524.vercel.app'
    : null

exports.previewHost = previewHost
exports.blogOrigin = process.env.NODE_ENV === 'development'
    ? 'http://localhost:3001/blog'
    : (previewHost || 'https://blog.practicepapers.io') + '/guide-content'
