# Dr. Zoya Skin & Aesthetics

## Goal
Build a polished, responsive dermatology publication that feels like a luxury skincare journal, with practical discovery, clear medical trust signals, consultation requests, and secure editorial publishing.

## Experience
- Establish an editorial visual system in ivory, champagne, and sage with distinctive typography, restrained motion, and original photography.
- Make the homepage a real publication front page: featured story, topical navigation, searchable article discovery, and clear consultation access.
- Add focused public views for the article library and article reading, skin conditions, treatment guides, and Dr. Zoya’s profile; give each route unique search-friendly metadata.
- Include article author/reviewer credentials, references, review status, and medical-information notices without inventing Dr. Zoya’s real qualifications.
- Add a guided consultation-request flow with validation and a clear confirmation state.
- Add a protected editorial dashboard for article drafting, references, medical review, and publication. Keep reviewer/admin access enforced by the backend.
- Leave clean future ad placements without showing pretend advertisements; link to Instagram only when an account is supplied.

## Technical approach
- Preserve the project’s TanStack Start structure and use existing design tokens and UI patterns.
- Use Lovable Cloud for persisted consultation requests and articles, plus authentication and server-enforced editorial permissions.
- Keep public article reads limited to published content; store draft/review content behind authenticated access.
- Use original project-stored imagery, with accessible responsive layouts and reduced-motion support.

## Verification
- Check the main publication, search/filter behavior, content routes, consultation submission, and protected editor flows at desktop and mobile sizes.
- Run the existing routing test and inspect preview build/runtime diagnostics.
