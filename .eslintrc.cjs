/**
 * Minimal ESLint config (legacy .eslintrc.cjs) so `next lint` runs non-interactively.
 * It extends the Next.js recommended rules. Adjust rules as needed.
 */
module.exports = {
  root: true,
  extends: ["next/core-web-vitals"],
  rules: {
    // Keep rules conservative for automated fixes.
    // You can add/adjust rules here.
  },
};
