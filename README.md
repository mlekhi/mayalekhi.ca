personal portfolio!

## Writing

The site checks the public Substack RSS feed on the first visit after an hour
and refreshes it in the background. Only posts currently in the feed appear.

To hide a post, add its slug to `hiddenPosts` in `app/writing/posts.ts`.
For example, add `'2025',` to hide `/writing/2025`. Deploy the change to
remove the listing and make the site URL return 404. Remove the entry to
restore it. This leaves the original on Substack unchanged.
