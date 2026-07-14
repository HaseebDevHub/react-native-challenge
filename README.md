# React Native Duplicate Submission Challenge

This repository is the starting point for a coding assessment. The order form
has a race condition: several presses in the same event turn can start several
requests before React commits its loading state.

## Local checks

```bash
npm ci
npm test
npm run typecheck
```

The assessment description and hidden test patch are supplied separately.
