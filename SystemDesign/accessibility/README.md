# Accessibility notes and practice

These notes cover the accessibility questions discussed in this chat, from WCAG levels through live-region code. Start with semantic HTML, add ARIA for missing information, and test actual user journeys with keyboard and assistive technology.

## Questions covered

1. What do WCAG levels A, AA and AAA mean, and which points should an app cover?
2. What is a screen reader?
3. What is ARIA, and why was it introduced when semantic HTML already existed?
4. What are examples of ARIA roles, properties and states?
5. How does describing an element with ARIA actually help accessibility?
6. What might a screen reader communicate for these roles, properties and states?
7. What is an ARIA live region?
8. How do you implement and compare assertive, polite and off live-region examples?

Use the [questions-only page](../../Questions/SystemDesign/accessibility.md) for interview practice.

## WCAG levels and app checklist

WCAG means Web Content Accessibility Guidelines. Its levels are cumulative: A covers the A criteria, AA covers A plus AA, and AAA covers all three levels. They are not percentages or an automated score. Conformance applies to all applicable criteria and complete processes, not just one accessible component.

The following is a revision checklist, not a complete WCAG 2.2 audit.

| Level | Meaning | Example |
| --- | --- | --- |
| A | Fundamental barriers addressed | Keyboard operation, labels and text alternatives |
| AA | A plus additional requirements | Contrast, visible focus and accessible status updates |
| AAA | A and AA plus further requirements | Enhanced contrast and additional media support |

### A requirements discussed

- Operate controls with a keyboard and avoid keyboard traps.
- Give meaningful images appropriate alternatives; use empty alt text for purely decorative images.
- Use headings, labels and a meaningful reading order.
- Identify form errors in text.
- Do not communicate information only through color.
- Caption applicable prerecorded video with audio.

### AA requirements discussed

- Text contrast is normally at least 4.5:1; large text uses 3:1, subject to criterion exceptions.
- Essential control boundaries and states need appropriate non-text contrast, generally 3:1.
- Provide visible keyboard focus that is not entirely obscured by author-created content.
- Support resizing text to 200% and reflow at narrow widths, with applicable exceptions.
- Expose relevant dynamic status messages without requiring focus.
- Provide an alternative to applicable dragging interactions.
- Make pointer targets at least 24 by 24 CSS pixels, or satisfy the criterion's spacing rules or other exceptions.
- Support accessible authentication, including mechanisms such as password managers and pasting rather than unnecessarily requiring memorization or transcription.
- Applicable live captions and prerecorded audio descriptions also belong in an AA media review.

### AAA examples discussed

- Enhanced contrast: normally 7:1 for regular text and 4.5:1 for large text.
- Enhanced pointer targets: 44 by 44 CSS pixels, with specified exceptions.
- Sign-language interpretation for applicable prerecorded media.

AAA is not recommended as a blanket requirement for all content. Establish the required target for the product and check the actual criteria. The examples here do not certify an application.

Sources: [WCAG quick reference](https://www.w3.org/WAI/WCAG22/quickref/), [conformance](https://www.w3.org/WAI/WCAG22/Understanding/conformance), [minimum target size](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html), [accessible authentication](https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html).

## Screen readers

A screen reader is assistive software that presents content, structure and control information through speech or a refreshable braille display. It does more than read text. Users can navigate headings, links, controls and states with keyboard commands or touch gestures. Examples include VoiceOver, NVDA and JAWS.

The browser exposes an accessibility tree based on HTML, ARIA and the rendered document. Assistive technology uses this information; it is not simply reading a screenshot.

```text
HTML and ARIA → Browser accessibility information → Screen reader → Speech or braille
```

### Basic examples

```html
<!-- Native role and accessible name -->
<button>Save</button>

<!-- Visible label associated with an input -->
<label for="email">Email address</label>
<input id="email" type="email">

<!-- A meaningful name for an icon-only button -->
<button aria-label="Close dialog">×</button>

<!-- Text alternative for a meaningful image -->
<img src="shoe.jpg" alt="Blue running shoe with a white sole">

<!-- A purely decorative image -->
<img src="decoration.svg" alt="">
```

The image paths above illustrate alternatives; supply real files when using them. Names such as Save and Email address identify purpose. Headings and landmarks provide navigation structure.

## Why ARIA exists alongside semantic HTML

ARIA means Accessible Rich Internet Applications. It supplements native HTML with accessibility roles, properties and states for dynamic content and custom interfaces such as tabs, tree views, autocomplete suggestions and changing status messages.

A native button already communicates that it is a button. It does not automatically describe a custom panel's expanded state or which panel it controls.

Prefer native HTML first. A div with role="button" does not automatically receive button keyboard behavior or focusability; use a real button when it meets the need.

```html
<!-- Avoid replacing a native button with this incomplete custom control. -->
<div role="button">Save</div>

<!-- Prefer this. -->
<button>Save</button>
```

For a simple disclosure, native HTML may already cover the interaction:

```html
<details>
  <summary>Delivery information</summary>
  <p>Estimated delivery is three working days.</p>
</details>
```

ARIA does not supply styling, click handlers or keyboard interaction. Incorrect ARIA can override correct native information and make an interface worse. Use it to supplement meaning, not as decoration.

Source: [ARIA authoring guidance](https://www.w3.org/WAI/ARIA/apg/practices/read-me-first/).

## Roles properties and states

| Category | Question answered | Examples |
| --- | --- | --- |
| Role | What is this element? | button, dialog, tab, tabpanel, alert, status |
| Property | What describes it or connects it to other content? | aria-label, aria-labelledby, aria-describedby, aria-controls |
| State | What is its condition now? | aria-expanded, aria-checked, aria-selected, aria-pressed, aria-disabled, aria-busy |

Role is written as role, not aria-role. Native elements often supply an implicit role, so adding role="button" to a button is unnecessary. Properties can change too; the distinction is not simply permanent versus changeable.

### Properties

| Property | Purpose |
| --- | --- |
| aria-label | Supplies an accessible name |
| aria-labelledby | References text that names the element |
| aria-describedby | References supplementary descriptive text |
| aria-controls | Identifies content a control affects |

```html
<label for="password">Password</label>
<input id="password" type="password" aria-describedby="passwordHelp">
<p id="passwordHelp">Use at least 12 characters.</p>
```

The label supplies the name. The paragraph supplies additional instructions, not a replacement for the label.

### States

| State | Meaning |
| --- | --- |
| aria-expanded | Expanded or collapsed |
| aria-checked | Checked, unchecked or mixed, as supported by the role |
| aria-selected | Selected within an appropriate selection widget |
| aria-pressed | Toggle button state |
| aria-disabled | Unavailable |
| aria-busy | Content is being updated |

Choose attributes supported by the element's role. Native checkbox checked state is normally expressed through the input's checked property, rather than duplicating it with aria-checked.

aria-disabled does not itself block clicks. Prefer native disabled where its behavior is appropriate; a custom unavailable control needs application behavior as well.

Source: [ARIA specification](https://www.w3.org/TR/wai-aria-1.2/).

## How ARIA helps a person use the app

A sighted user may see that a Filters panel is open. aria-expanded lets a screen-reader user obtain that same state information. aria-controls describes the relationship to the panel, although a reader does not necessarily speak its target ID.

The information is useful because it tells a user what can be activated, what it does and what happened. It does not replace working keyboard interaction or focus management.

### Disclosure example

```html
<button id="toggle" type="button"
        aria-expanded="false" aria-controls="filters">Filters</button>
<div id="filters" hidden>
  Filter options…
</div>

<script>
  const button = document.querySelector("#toggle");
  const panel = document.querySelector("#filters");

  button.addEventListener("click", () => {
    const expanded = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!expanded));
    panel.hidden = expanded;
  });
</script>
```

The native button supplies keyboard activation; JavaScript changes the content visibility and accessibility state together. See the [working HTML and ARIA demo](examples/semantic-html-and-aria.html).

Source: [W3C disclosure pattern](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/).

## What a screen reader may communicate

Wording, order and timing vary by screen reader, browser and user settings. These are representative announcements, not guaranteed transcripts.

| Example | Possible announcement |
| --- | --- |
| Native Save button | Save, button |
| Icon button named with aria-label | Close dialog, button |
| Email input with associated label and description | Email, edit text. We will send your receipt here |
| Filters button with aria-expanded="false" | Filters, button, collapsed |
| Filters button with aria-expanded="true" | Filters, button, expanded |
| Mute toggle with aria-pressed="false" | Mute, toggle button, not pressed |
| Mute toggle with aria-pressed="true" | Mute, toggle button, pressed |
| Submit button with aria-disabled="true" | Submit, button, unavailable |
| Appropriate selected tab | Overview, tab, selected |
| Labeled native checked checkbox | Remember me, checkbox, checked |

Users hear meaning, not literal attribute names such as aria-expanded equals true. A role or a relationship is not necessarily spoken verbatim.

## Live regions

A live region enables assistive technology to announce relevant changes without moving keyboard focus to the changed content. It is useful for save confirmations, cart updates and search-result counts.

Without moving focus, a message elsewhere in the page may otherwise go unnoticed. A live region does not transport server data: SSE or fetch may obtain data, JavaScript updates the DOM, and the live region communicates an appropriate update.

### Politeness settings

| Setting | Intended behavior | Example |
| --- | --- | --- |
| aria-live="polite" | Announce at the next suitable opportunity | Changes saved |
| aria-live="assertive" | Request high-priority announcement, possibly interrupting current speech | Urgent session-expiry warning |
| aria-live="off" | Do not automatically announce changes when focus is outside the region | Frequently changing score |

Off does not hide the content, remove it from the accessibility tree or prevent a user from navigating to read it. Changes may still be announced when focus is within the region. Assertive is a priority request, not a guarantee of identical timing on every screen reader.

### Live roles

```html
<!-- Implicitly polite and atomic -->
<p role="status"></p>

<!-- Implicitly assertive and atomic -->
<p role="alert"></p>
```

These roles have their own semantics as well as live behavior. You normally do not need to repeat the equivalent aria-live attribute. Alert messages should not move focus; an alert dialog is a different interaction.

### Announce a cart update

```html
<button id="addButton" type="button">Add to cart</button>
<p id="cartStatus" role="status"></p>

<script>
  let quantity = 0;

  document.querySelector("#addButton").addEventListener("click", () => {
    quantity++;
    const noun = quantity === 1 ? "item" : "items";

    document.querySelector("#cartStatus").textContent =
      `Running shoes added. ${quantity} ${noun} in your cart.`;
  });
</script>
```

Focus remains on the button. The reader may announce Running shoes added. 1 item in your cart.

### Atomic announcements

```html
<p aria-live="polite" aria-atomic="true">
  Your cart contains <span id="count">0</span> items.
</p>
```

When the number changes, aria-atomic="true" requests the whole message rather than only the changed part. The status role already implies atomic behavior.

### Practical rules

- Put the live region in the DOM before changing its text; an initially empty region is a useful pattern.
- Do not hide the region from the accessibility tree with hidden, display:none or aria-hidden="true".
- Do not turn the whole app into a live region.
- Avoid announcing every tiny change or every second of a timer.
- Keep routine updates polite; reserve assertive or alert for genuinely urgent information.
- Identical text assignments may not trigger a new announcement. The practice demo changes counters so each update is distinct.
- Test with the actual assistive technology used by the target audience.

Sources: [aria-live](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-live), [status messages](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html), [alert pattern](https://www.w3.org/WAI/ARIA/apg/patterns/alert/).

## Complete polite assertive and off demo

Save or open [live-regions.html](examples/live-regions.html). It includes all three examples requested in the chat.

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>ARIA Live Regions Practice</title>
</head>
<body>
  <h1>Live Regions Demo</h1>
  <p>Enable your screen reader, then try each button.</p>

  <!-- POLITE: announce at a suitable pause. -->
  <section>
    <h2>1. Polite — normal updates</h2>
    <button id="saveButton" type="button">Save changes</button>
    <p id="saveStatus" aria-live="polite" aria-atomic="true"></p>
  </section>

  <!-- ASSERTIVE: request an urgent announcement. -->
  <section>
    <h2>2. Assertive — urgent updates</h2>
    <button id="warningButton" type="button">Trigger demo warning</button>
    <p id="warningStatus" aria-live="assertive" aria-atomic="true"></p>
  </section>

  <!-- OFF: no automatic announcement while focus is outside. -->
  <section>
    <h2>3. Off — updates without automatic announcements</h2>
    <button id="scoreButton" type="button">Update demo score</button>
    <p id="scoreStatus" aria-live="off">Score: 120 runs.</p>
  </section>

  <script>
    let saves = 0;
    let warnings = 0;
    let score = 120;

    document.querySelector("#saveButton").addEventListener("click", () => {
      saves++;
      document.querySelector("#saveStatus").textContent =
        `Changes saved successfully. Save number ${saves}.`;
    });

    document.querySelector("#warningButton").addEventListener("click", () => {
      warnings++;
      document.querySelector("#warningStatus").textContent =
        `Demo warning ${warnings}: Your session is about to expire.`;
    });

    document.querySelector("#scoreButton").addEventListener("click", () => {
      score++;
      document.querySelector("#scoreStatus").textContent =
        `Score: ${score} runs.`;
    });
  </script>
</body>
</html>
```

| Button | Visual result | Expected accessibility behavior |
| --- | --- | --- |
| Save changes | Success message updates | Polite announcement |
| Trigger demo warning | Example warning updates | Assertive announcement request |
| Update demo score | Score increases | No automatic live announcement while focus remains on the button outside the region |

## Run and test the examples

From the repository root:

```bash
python3 -m http.server 3005 --directory SystemDesign/accessibility/examples
```

- [Live regions demo](http://localhost:3005/live-regions.html)
- [Semantic HTML and ARIA demo](http://localhost:3005/semantic-html-and-aria.html)

Use Tab and Shift+Tab to navigate, Enter or Space on buttons, and a screen reader to inspect meaning. In the second example, open and close Filters, toggle Mute, add an item, and open the help dialog. Native dialog behavior supports Escape to close.

For a full app review, combine automated checks with manual keyboard and screen-reader testing, contrast checks, text resizing to 200%, narrow layouts, forms, dialogs and menus. Include people with disabilities in usability testing where possible. Automated scores alone do not establish WCAG conformance.

## Interview revision

- A, AA and AAA are cumulative conformance levels, not percentages.
- A screen reader communicates content, structure and control meaning through speech or braille.
- Semantic HTML supplies built-in meaning and often behavior. ARIA supplements missing information.
- Role is identity, property is context, and state is current condition.
- ARIA describes controls; implementation must keep behavior and state consistent.
- A live region communicates an update without moving focus.
- Polite waits for a suitable opportunity; assertive requests urgency; off is not hidden.
