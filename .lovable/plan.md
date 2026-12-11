# Task address map and copy link

## What will change
- Show an embedded Google Map for the task’s saved Customer Address in the task detail popup.
- Include a Google Maps search link for that same address when copying one task or multiple tasks.
- Keep the feature address-only; it will not change task records or calculate routes.

## Technical details
- Use Google Maps Embed API with the Google Maps connector’s browser key and the stored address query; show a safe fallback link if the map cannot be configured.
- Update the existing task detail and clipboard-copy flows, using the current design system.
- Google Maps rendering cannot be live-tested in this sandbox; validate code/build and report that limitation.