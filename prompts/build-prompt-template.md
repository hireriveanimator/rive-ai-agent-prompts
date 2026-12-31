# Build prompt template for the Rive AI Agent

Copy this into the Agent tab in Build mode and fill in the angle brackets.

```text
Build mode. Artboard: <ArtboardName>, size <W>x<H>.
Goal: <one sentence: what it is and where it lives in the app>.

Data: create one view model named <ViewModelName>, set it as the
artboard's default view model, and give it a Default instance with:
- <propertyName> (<boolean | number | string | trigger | enum | color>): <what the app sets>
- <propertyName> (<type>): <what the app sets>

States: one state machine named <StateMachineName>:
- <State>: <what it looks like> when <condition on the properties>
- <State>: <what it looks like> when <condition on the properties>

Rules:
- Drive every state from the view model properties above. Don't add state machine inputs.
- Use these exact names. Don't rename anything I listed.
- Group the artwork by part (<part>, <part>) with clear names, so I can edit it by hand.
- When you're done, list every view model property you created with its type.
```

## Example: a like button

```text
Build mode. Artboard: LikeButton, size 160x160.
Goal: a heart like button for a post card in a social feed.

Data: create one view model named LikeButtonVM, set it as the
artboard's default view model, and give it a Default instance with:
- isLiked (boolean): true when the user has liked the post
- count (number): number of likes
- label (string): the count as text, for example "1.2k"
- tap (trigger): the app fires it on every tap

States: one state machine named Main:
- Idle: grey outline heart when isLiked is false
- Liked: red filled heart with a short pop when isLiked becomes true
- Unliked: the heart shrinks back to the outline when isLiked becomes false
- On tap: a small squash on the heart every time tap fires

Rules:
- Drive every state from the view model properties above. Don't add state machine inputs.
- Use these exact names. Don't rename anything I listed.
- Group the artwork by part (Heart, Outline, Label) with clear names, so I can edit it by hand.
- When you're done, list every view model property you created with its type.
```
