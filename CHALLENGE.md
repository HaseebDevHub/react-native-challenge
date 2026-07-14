# Prevent duplicate order submissions

The `CreateOrderScreen` currently allows multiple order requests to start when
the Submit button is pressed repeatedly before the loading state has rendered.
This can create duplicate orders.

Update the submission flow so that only one request can be active at a time.
The guard must take effect synchronously when a valid submission starts. Keep
the existing validation, loading indicator, error alert, input trimming, and
success callback behavior.

After a request rejects, the user must be able to retry. Do not add throttling,
arbitrary timeouts, global mutable state, or new runtime dependencies.

## Expected behavior

- Rapid consecutive presses start exactly one request.
- The button remains disabled and the loading indicator is visible while the
  request is pending.
- A rejected request releases the guard and permits a new submission.
- Empty or whitespace-only fields never start a request.
- Successful requests still call `onSuccess` with the created order.
