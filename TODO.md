# TODO: Add Intro Page with Animations to CipherStudio

- [x] Add state `showIntro` in `pages/index.js` to control intro visibility
- [x] Add `useEffect` for 10-second timer to automatically hide intro
- [x] Add `useEffect` for Enter key press to immediately hide intro
- [x] Create inline `Intro` component in `pages/index.js` displaying "cipherschool" with animations
- [x] Update conditional rendering in `pages/index.js` to show Intro if `showIntro` is true, else show IDE
- [x] Add CSS for intro styling and animations in `styles/globals.css`
- [x] Run `npx next dev -p 3000` to test the intro page and transition (Next.js server started successfully)
- [ ] Verify animations and key press functionality
- [ ] Adjust animations or timing if needed
=======
# TODO: Add Intro Page with Animations to CipherStudio

- [x] Add state `showIntro` in `pages/index.js` to control intro visibility
- [x] Add `useEffect` for 10-second timer to automatically hide intro
- [x] Add `useEffect` for Enter key press to immediately hide intro
- [x] Create inline `Intro` component in `pages/index.js` displaying "cipherschool" with animations
- [x] Update conditional rendering in `pages/index.js` to show Intro if `showIntro` is true, else show IDE
- [x] Add CSS for intro styling and animations in `styles/globals.css`
- [x] Run `npx next dev -p 3000` to test the intro page and transition (Next.js server started successfully)
- [ ] Verify animations and key press functionality
- [ ] Adjust animations or timing if needed
=======
# TODO: Enhance ResizableTwoPane with Animations and Movability

## Tasks
- [x] Update `src/components/ResizableTwoPane.tsx` to support vertical resizing (add orientation prop and logic for vertical drag).
- [x] Add smooth animations to resizing and divider drag in `ResizableTwoPane.tsx` using CSS transitions or Framer Motion.
- [x] Update `src/AppContent.tsx` to add state for layout orientation (horizontal/vertical) and pane swap.
- [x] Add a toggle button in `AppContent.tsx` (e.g., in header) to switch orientation and swap editor/preview positions.
- [x] Apply subtle animations to pane swaps and layout changes in `AppContent.tsx`.
- [x] Test the app locally to ensure animations work smoothly and no conflicts with Sandpack.
- [x] Verify performance and adjust animations if needed.
>>>>>>> 0834ce6a61db04589f68d28a5f41a0f6abaf1b28
