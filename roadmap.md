# Companies Directory – Roadmap

## Vision
- Deliver a responsive React app listing companies operating in India with rich filtering, sorting, and pagination, integrated with a working API.
- Use a mock API with ~50–80 companies and ensure smooth UX with loading, error, and empty states.
- Keep your approved frontend intact: cards layout, filters, sorting, pagination, and styling.
- Deploy on Netlify and provide a short walkthrough video per assignment.

## Decisions Confirmed
- Dev/Prod API strategy: Dev = JSON Server with query params; Prod = static `public/companies.json` with client-side filter/sort/pagination. No Netlify Functions (out of scope for deadline).
- Persist filter/sort in URL: nice-to-have. If time permits, persist `{search, industry, location, size, foundedRange, sort, page}` with `useSearchParams`. Skip if time is tight.
- Logos: use placeholders by default (initials-based avatar or neutral placeholder). Do not scrape. Optionally use safe hosted logo URLs for a few well-known brands.
- Additional filters: keep current set (Industry, Location, Size, Founded range + Search + Sort + Pagination). Do not add more to avoid scope creep today.

## Scope & Constraints
- Maintain current UI and interactions; only replace the data source and wire proper loading/error states.
- Use TanStack Query for data fetching, caching, and smooth pagination.
- Introduce a single adapter in `src/lib/api.ts` so the UI calls one function regardless of environment (dev/prod).
- Search is debounced (300ms). Netlify SPA redirect file included.
- Data is for demo purposes; size buckets may be approximate. Add an explicit note in README.

## Current Frontend Assessment
- Stack: Vite, React 18, TypeScript, Tailwind CSS, shadcn UI, TanStack Query provider preconfigured.
- Page `Index.tsx` includes:
  - Search by name, filters (industry, location, size, founded year range), sorting (name, founded), and pagination.
  - Components for card display, loading skeleton, empty state, and filter panel.
- Gaps to address:
  - No API integration: data is from local `mockCompanies.ts`.
  - Loading state not driven by Query (`isLoading`/`isFetching`).
  - No error handling path (no `isError` usage, inline error, toast, or retry).
  - Pagination is client-side; needs server-aware behavior and `X-Total-Count` handling in dev mode.
  - Filters are static lists; acceptable per assignment; ensure they map cleanly to data.

## Data Model & Mock API Design
- Company schema (aligned with UI):
  - `id: string`
  - `name: string`
  - `logo: string` (optional; placeholder or logoUrl)
  - `industry: string`
  - `location: string` (Indian cities)
  - `size: "1-10" | "11-50" | "51-200" | "201-500" | "500+"`
  - `founded: number` (year)
  - `website: string`
  - `description?: string`

- Dev API (JSON Server):
  - Endpoint: `GET /companies`
  - Query params:
    - `q`: text search on `name` (and optionally `description`)
    - `industry`, `location`, `size`: exact matches
    - `founded_gte`, `founded_lte`: numeric range
    - `_sort=name|founded`, `_order=asc|desc`
    - `_page`, `_limit`: pagination (with `X-Total-Count` header)
  - Single item: `GET /companies/:id`

- Prod API (Static JSON):
  - Path: `/companies.json` (served from `public/`)
  - Filters/sort/pagination computed client-side to preserve current UI.

## Data Sourcing Plan (~50–80 Indian Companies)
- Sources: public web data (Wikipedia, Fortune India 500, NSE/BSE lists, industry directories, notable startups), recorded with name, founded year, website, and HQ city.
- Coverage: cross-industry mix (Technology/IT services, Finance, Healthcare/Pharma, E-commerce, Education, Manufacturing/Automobile, Telecom, Energy, FMCG, Retail).
- Locations: Indian metros and tech hubs (Bengaluru, Mumbai, Hyderabad, Gurugram, Pune, Chennai, New Delhi, Noida, Kolkata).
- Data fields:
  - Name, website, founded year, industry, location, size bucket (approximate when public ranges are unclear), optional description.
- Ethics & accuracy:
  - Use only publicly available information; avoid proprietary content.
  - Logos: keep placeholders to avoid licensing concerns.
  - README: explicitly note dataset is for demo purposes and size buckets are approximations.

## Integration Plan
- Implement `src/lib/api.ts` with a single adapter:
  - `fetchCompanies(params)` converts UI state (search, filters, sort, page) to a unified interface.
  - Dev: map UI state → JSON Server params; read `X-Total-Count` to compute pagination.
  - Prod: load once from `/companies.json`, then apply filters/sort/pagination in-memory with memoized pure helpers.
- Update `Index.tsx` to use `useQuery`:
  - `queryKey`: `["companies", { search, filters, sort, page, limit }]`
  - `queryFn`: calls `fetchCompanies` with mapped params.
  - Use `keepPreviousData: true` for smooth pagination.
  - Debounce search input at ~300ms to cut re-renders/queries.
  - Sorting uses a stable secondary key (e.g., `name`) as tiebreaker when sorting by `founded`.
  - Drive `LoadingSkeleton` from `isLoading || isFetching`.
  - On error: show an inline error block with Retry, and a toast for network errors. Provide a forced retry button that bumps a `refreshKey`.
  - Empty state: include a “Clear filters” action (duplicate of filter bar control) for convenience.

## Routing & Deployment
- Add Netlify SPA redirect: create `public/_redirects` with `/* /index.html 200` so deep links and URL params don’t 404 in production.
- README: include build and deploy settings (Vite + Netlify: build `npm run build`, publish `dist/`).

## Performance
- Page size: 12 or 16 items to balance clarity and speed.
- Memoize derived lists with `useMemo`.
- If dataset grows > 200, consider list virtualization later (out of scope now).

## Accessibility
- Ensure inputs have visible labels or `aria-label`s.
- Use proper semantics for any tabular elements (if added): `<thead>`, `<th scope="col">`.
- Ensure focus rings are visible and keyboard navigation works.

## Testing & QA Checklist
- Load success with data displayed.
- Error state appears; Retry works; toast shown for network failures.
- Empty state shows when no results; “Clear filters” works.
- Search debounce (~300ms) prevents excessive queries.
- Each filter works alone and in combination.
- Sorting works both directions; stable tiebreaker applied.
- Pagination: next/prev and page numbers work; keep-previous-data pattern applied.
- Mobile layout verified; desktop layout verified.
- Keyboard navigation and focus management are usable.

## Execution Phases
1) Alignment & Approval (this document)
   - Confirm API approach, adapter design, debounce, sort tiebreaker, and deployment strategy.

2) Dataset Creation (~50–80 companies)
   - Compile and validate data from public sources.
   - Save as `db.json` (for JSON Server) and `public/companies.json` (for Netlify).

3) Mock API Setup (Dev)
   - Add `json-server` dev dependency and script (e.g., `npm run api`).
   - Serve `db.json` with supported query params.

4) API Client & Integration
   - Implement `src/lib/api.ts` adapter.
   - Replace local `mockCompanies` usage with `useQuery` in `Index.tsx`.
   - Wire loading and error states to `LoadingSkeleton`, inline error, and toast.
   - Compute `totalPages` from API (dev) or client-side (prod).
   - Add search debounce and stable secondary sort key.

5) Routing & Deployment Prep
   - Add `public/_redirects` for SPA routing.
   - Update README with data source note, build & deploy steps.

6) QA & Polishing
   - Run the Testing & QA checklist end-to-end.
   - Verify accessibility bullets.
   - Check mobile responsiveness and performance for ~50–80 items.

7) Deployment & Submission
   - Deploy to Netlify.
   - Record a 2–3 minute walkthrough video.
   - Video outline:
     - Intro
     - Code tour (`api.ts`, `Index.tsx`, filters)
     - Demo (filters/sort/pagination + error/empty)
     - Why mock API

## Deliverables
- `public/companies.json` (~50–80 companies dataset).
- `db.json` for JSON Server (dev-only).
- `src/lib/api.ts` (single adapter + typed API client).
- Updated `Index.tsx` using `useQuery` and proper UX states.
- `public/_redirects` for Netlify SPA routing.
- README updates (data source note, build & deploy).
- Netlify live link and short walkthrough video.

## Success Criteria (Acceptance)
- UI unchanged in layout and components; all filters, sorting, and pagination work as before.
- Data loads via an HTTP endpoint; app shows accurate loading, error, and empty states.
- Search by name works with debounce; filters correctly narrow results; sorting works in both directions with tiebreaker.
- Pagination implemented with smooth transitions.
- App builds and runs on Netlify; repository and video provided.

## Risks & Mitigations
- Netlify cannot host JSON Server: use static JSON for prod; consider Netlify Functions later (out of scope now).
- Deep-link 404s: solved by `public/_redirects` SPA routing.
- Data inconsistencies: size buckets approximate; document sources and assumptions in README.
- Performance: TanStack Query caching and `keepPreviousData` minimize UI flicker.

---
Once you approve this roadmap, I will proceed phase by phase, starting with dataset creation and the dev mock API setup, followed by adapter integration and QA.