// The migration branch can be tested before the public origin changes.
// Never serve a preview build to production visitors.
const staging = process.env.VERCEL_ENV === 'preview'
    && process.env.VERCEL_GIT_COMMIT_REF === 'feat/blog-subdirectory'

exports.blogOrigin = process.env.NODE_ENV === 'development'
    ? 'http://localhost:3001/blog'
    : staging
        ? 'https://pp-blog-git-feat-blog-subdirectory-kirans-projects-a012f524.vercel.app/guide-content'
        : 'https://blog.practicepapers.io/guide-content'
