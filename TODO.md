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
