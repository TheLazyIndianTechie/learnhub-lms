import { withAuth } from 'next-auth/middleware';

export default withAuth(
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  function middleware(_req) {
    // Add any additional middleware logic here
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        const { pathname } = req.nextUrl;

        // Allow access to auth pages
        if (pathname.startsWith('/auth')) {
          return true;
        }

        // Require authentication for dashboard routes
        if (pathname.startsWith('/creator') || pathname.startsWith('/student')) {
          return !!token;
        }

        return true;
      },
    },
  }
);

export const config = {
  matcher: ['/creator/:path*', '/student/:path*', '/auth/:path*'],
};