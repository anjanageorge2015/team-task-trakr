# Edit Pending Expense Records

## Scope
Allow administrators to edit any pending expense record in FinOps. Keep the existing rule that non-admin users can edit only their own pending records. Approved, rejected, and paid records remain non-editable.

## Implementation
- Update the pending-row edit action visibility in `ExpenseManagement.tsx` to include admins.
- Reuse the existing expense edit form and update flow; keep all other expense statuses unchanged.
- Verify the updated app reports no build errors.

## Technical details
The current expenses RLS policies already allow admins to manage every expense, so no database policy change is required.
