# Margaret's Phone

A clickable prototype of a simple phone app for Margaret, an 82-year-old user. Built for a UX/UI class.

## How to run it

Open `index.html` in any web browser. There's nothing to install. For the most realistic view, use your browser's phone or device mode.

All of the data is made up. Calls, messages and photo sharing are simulated.

## Features

| Feature | What Margaret can do |
|---|---|
| 📞 **Call Family** | Tap a family member, confirm with a big "Yes, call" button, and hang up with a big red "End call" button. |
| 📅 **My Calendar** | See this week's plans as a simple list, with "Today" and "Tomorrow" labeled. A button reads today's plans out loud. |
| 💬 **Messages** | Unread messages are labeled "New". She can have messages read out loud, reply with one tap, or call the person instead. |
| 🖼️ **Photos** | Browse large photos, open one, and share it with a family member in two taps. |
| 🔎 **Bigger text** | One button on the home screen makes all text larger. The setting is remembered. |
| 🆘 **I need help** | One button goes straight to calling her daughter. |

## Design decisions

- **Four big tiles on the home screen.** Every feature is one tap away, and each has its own color, icon and label.
- **Words next to every icon.** Icons alone can be unclear, so nothing relies on an icon by itself.
- **A Home button on every screen**, always in the same spot, so she can't get lost.
- **Large text and large tap targets.** Text starts at 22px and buttons are at least 64px tall, for aging eyes and less steady hands.
- **High contrast and plain language.** It says "Call Susan?", not "Initiate call".
- **Confirmation before calling**, so an accidental tap doesn't start a call.
- **Read-aloud buttons** for messages and the calendar.
- **No swiping, long presses or hidden menus.** Everything is a visible button.
- **Accessibility:** clear keyboard focus outlines, screen-reader labels, and reduced motion when the device asks for it.

## Files

- `index.html` – page shell
- `styles.css` – visual design
- `app.js` – screens, sample data and navigation
