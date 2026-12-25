# Maintaining projects

Edit `src/data/projects.ts`. The array order controls the listing, alternating covers and previous/next links. All entries appear, regardless of status or featured.

- **Add** a copy of an existing object with a unique stable ID and a unique lowercase hyphenated slug. The route is `/projects/<slug>`.
- **Edit** the fields in that object. Keeping its slug preserves bookmarks. Use `completed`, `in-progress` or `planned` for status.
- **Delete** an object to remove its listing and detail page. An empty array displays an empty state.
- **Reorder** by moving whole objects in the array.
- **Covers** go in `public/projects/<slug>/`. Set coverImage to a public path such as `/projects/my-project/cover.webp`. Landscape 16:9 works best. Other ratios fit without cropping. The supplied SVGs are concept illustrations.
- **Screenshots** go in the same folder. List their distinct public paths in screenshots in viewing order. Leave screenshots or features as [] to hide that section.
- **Links** are optional. Add githubUrl and/or liveUrl as full HTTPS URLs. Omit unavailable links.

Run `npm run dev` to preview. For direct links in production, configure the host to serve index.html for client-side routes.
