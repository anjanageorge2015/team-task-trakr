# Add vendor call report template links

## User-facing changes
- Add an optional call report template URL to each vendor in Vendor Management.
- Allow the URL to be entered or changed while creating or editing a vendor, and show a clickable link when one is saved.

## Technical details
- Add a nullable `call_report_template_link` field to `public.vendors`; keep existing access rules unchanged.
- Save and load the field through the existing Vendor Management flow. Leave the separate task-form quick-add flow unchanged.
- Verify the preview build and inspect the resulting vendor form/list behavior.
