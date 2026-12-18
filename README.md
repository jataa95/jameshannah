# Hannah James — portfolio

Portfolio site for visual artist **Hannah James** ([@__jameshannah](https://www.instagram.com/__jameshannah/)).

The site is built around her own statement, *"My art speaks about myself, my environment and life"*:

1. **Hero**: her name set large, with paintings floating around it that react to the pointer.
2. **Statement**: the words ink in as you scroll.
3. **Chapters I–III** (*Myself*, *My Environment*, *& Life*): pinned "rooms". You scroll down and the wall slides sideways. On phones it becomes a swipe strip.
4. **Studies**: the monochrome oil-wash underpaintings.
5. **Exhibitions**, then **Contact** (Instagram).

Click any painting to open the full-screen viewer. The background takes on the painting's colour, and you can move between works with the arrow keys or by swiping.

## Editing content

Everything lives in [`lib/works.ts`](lib/works.ts): titles, medium, notes, which chapter a work sits in, and the exhibitions list.
The titles are **working titles**, so replace them with the real ones.
To add a painting, put the image in `public/works/`, import it at the top of `lib/works.ts`, and add an entry.

## Develop

```bash
npm install
npm run dev
```

Built with Next.js 16 (App Router). Deploy by importing the repo into Vercel, with no configuration needed.
