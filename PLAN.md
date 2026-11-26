# Notely

## Pitch
A split-pane notes app where you type Markdown on the left and see it rendered on the right, with notes saved and searchable.

## Who it's for
Students and writers who take notes in Markdown and want to see the formatted result as they type.

## MVP features
- [ ] Editor
- [ ] Preview
- [ ] Saving
- [ ] Note list
- [ ] Search

## Later
- (ideas go here, not built yet)

## Stack
- **React** (frontend): builds the interface from reusable components, so the editor, preview, and sidebar can each be changed on their own.
- **Express** (API server): a small, widely used Node.js framework for handling requests, which keeps the server code short and easy to follow.
- **MongoDB** (database): stores each note as a flexible document, so a note's title, body, and timestamps can be saved without defining a rigid table structure first.