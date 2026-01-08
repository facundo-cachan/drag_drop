# Changelog - SIGESTA Frontend

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Fixed
- **InputIcon**: Prevented value loss when toggling input type (e.g., password visibility) by implementation of controlled state.
- **Performance**: Memoized the `value` prop in `ThemeProvider` to prevent unnecessary re-renders of consuming components.
- **Performance**: Memoized the `value` prop and navigation functions in `NavigatorProvider`.
- **NavigatorProvider**: Fixed the `navigate` function to use `router.push()` instead of `redirect()`, which was causing navigation to fail in client-side callbacks.
- **Cleanup**: Removed unused commented-out code and variables in `NavigatorProvider` and `InputIcon`.
- **AnimateHeight**: Replaced global `isNaN` and `isFinite` with `Number.isNaN` and `Number.isFinite` for better reliability and consistency.
- **AnimateHeight**: Simplified ternary expressions by using `Math.max()` for negative height clamping.
- **Icon**: Used `String.raw` in the regular expression to avoid double-escaping backslashes and added JSDoc documentation.
- **Dropdown**: Replaced custom dropdown implementation with native HTML `<select>` element to improve accessibility and fix "listbox" role issues across devices.


### Added
- **Middleware**: Added route protection for `/backoffice` paths in `proxy.ts`, validating authentication via cookie.
- **Auth**: Updated `signIn` page to set both `sessionStorage` and `document.cookie` for compatibility with middleware protection.
- **Tabs**: Created a new flexible `Tabs` component in molecules with state management and Tailwind CSS support, including comprehensive documentation in `README.md`.
- **Table**: Documented the flexible compound `Table` organism component in its own `README.md`.

### Changed
- **Architecture**: Refactored `InputProps` and the atomic `Input` component to clarify `onChangeText` as a string-based callback, following standard React patterns.
