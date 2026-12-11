---
title: UI and UX design
summary: Start from a concept, plan the pages and the user flow, then choose navigation, colour, shape, type and motion.
---

> [!aha] If people cannot find or do what they came for, good code does not help them.

## UI is not UX

| | UI (user interface) | UX (user experience) |
|---|---|---|
| About | How it looks | How it feels to get something done |
| Includes | Colour, type, shape, spacing, buttons, icons | Pages, navigation, order, wording, speed, errors |
| Question | Is it clear and consistent? | Did I get what I came for, without trouble? |

**A good-looking UI can have terrible UX.**

## Concept first

Before any code, finish this sentence: "I want to make a site that ..." Then decide:

1. **The idea**: what it should be and how it should feel
2. **Pages**: which ones are really needed
3. **Navigation**: how people move between them
4. **User flow**: the path from arriving to getting what they came for

Then build a first version and adjust it. The plan does not need to be perfect, but it needs to exist.

```
concept -> pages -> navigation and user flow -> build -> use it -> adjust
                                                  ^                  │
                                                  └──────────────────┘
```

For a school site, a flow could be: home -> news -> one announcement. If a parent needs five clicks to find the term dates, change the plan, not the colours.

## Choose the navigation

| Navigation | Use it when |
|---|---|
| Top bar | Quick jumps to the main places |
| Sidebar with names | There are many pages, or topics read in order, such as lessons |
| Sidebar with icons only | The site is a tool, and people switch between the same functions |
| Bottom bar (footer tabs) | Mostly for phones, where the thumb reaches it |

One site can use more than one.

## Look at this site

| Part | Why it is there |
|---|---|
| Top bar | Menu and search, reachable from anywhere |
| Icon bar | Switches between the main areas |
| Sidebar tree | Many chapters, grouped by folder and read in order |
| Search | Jumps to a word without opening folders one by one |

The concept is "a code editor for lessons". That one idea explains the layout: a file tree, tabs and a status bar.

## Colour

- Start from **black and white**: dark text on light, or swapped for dark mode
- Add colour to suit the project, after the page already reads well in black and white
- Give each colour a job, such as links, the current page or a warning
- Do not use colour as the only signal

## Shape and cards

| Style | Feel |
|---|---|
| No cards | Plain and quiet, headings and space do the grouping |
| Rectangle | Firm and technical |
| Curved | Soft and friendly |

Let the **concept's mood** choose, then use the same style everywhere. Not every piece of text needs a box.

## Type

**One font, two weights**: regular for reading, bold for headings and what must stand out. Use size and space for the rest. Check that the font has every language you need, such as Thai.

## Make clickable things obvious

If people are not sure something is a button, the design failed.

- **Hover changes it.** A small colour change is enough, such as light grey to grey
- **Familiar place.** Put navigation and actions where people already expect them
- **Same look, same behaviour.** Do not style plain text like a button

```css
button       { background: #eee; cursor: pointer; }
button:hover { background: #ccc; }
```

Phones have no hover, so the button must still look like a button without it. Keyboard users need a visible focus too.

## Motion

A scroll animation asks people to **stop, look and watch**. Use it only where you want to show something off, such as a launch or a showcase.

Everywhere else, let people scroll normally. Do not annoy them. If you animate, respect the "reduce motion" setting.

## Phone or desktop first?

**It depends on who uses it.** Design first for the device your users hold most, then fit the other one.

## What to avoid

| Problem | Do instead |
|---|---|
| Cannot find things | Clear navigation, search when there is a lot |
| Crowded page | Remove, group, add space |
| Generic "AI look" | Start from your own concept, not the default template |
| Forced scroll animation | Normal scrolling |
| No hover, unclear buttons | Hover change and familiar placement |

## Do not leave people stuck

| Moment | Show |
|---|---|
| Loading | That something is happening |
| Empty list | Why it is empty and what to do |
| Error | What went wrong and how to fix it, keeping what they typed |
| Success | That it worked |
| Deleting | A way to cancel or undo |

## Check and adjust

1. **Use it yourself** as a visitor. Do a real task from start to end
2. **Open it on a real phone**
3. **Look with your eyes**: spacing, alignment, anything that feels off from the concept

You already know where everything is, so if you can, also watch a friend try it without helping.

## Try it

1. Write one sentence for your concept, then list the pages it needs.
2. Draw the user flow for the most common visit. Count the clicks.
3. Which navigation fits a calculator tool, a course with 40 lessons and a one-page event site? Why?
4. Find a button on any site with no hover change. Write the CSS that would fix it.
