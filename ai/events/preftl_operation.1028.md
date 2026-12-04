# Is There Life Out There?

- **Type:** Event
- **ID:** `preftl_operation.1028`
- **Listed in:** [Events > preftl_operation](https://www.stnewhorizons.org/ai/events/groups/preftl-operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl_operation&selectedEvent=preftl_operation.1028](https://www.stnewhorizons.org/events.html?namespace=preftl_operation&selectedEvent=preftl_operation.1028)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `preftl_operation` (faction: generic, category: misc, 25 events)
- **Title:** Is There Life Out There? (text key `preftl_operation.1026.name`)
- **Triggered only:** No (can fire on its own when its trigger conditions are met)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from.target.capital_scope`
- **Based on event:** [Is There Life Out There?](https://www.stnewhorizons.org/ai/events/preftl_operation.1026.md) (`preftl_operation.1026`) (inherits its definition)
- **Picture:** `GFX_evt_diplomatic_visit` ([image](https://www.stnewhorizons.org/pictures/diplomatic_visit.webp))
- **Source file:** `first_contact_dlc_operations_events.txt`

## Description

No text of its own (the text is chosen inside the condition below).

**Condition** (this text is used if):

- **Hidden:From -> Target:**
  - **Depending on:**
    - Trigger: Current Awareness Level
    - **Full:**
      - The actions of our operatives have caused the \[this.GetSpeciesNamePlural\] to fear the night sky. The efforts of our Spy Network operatives have led the inhabitants of \[this.capital_scope.GetName\] to understand they are not alone in the universe. They may now be contacted without risk of extreme shock.
    - **High:**
      - The actions of our operatives have caused the \[this.GetSpeciesNamePlural\] to fear the night sky. Many are now concerned they are not alone in the universe. They believe the truth is out there, but they have little interest in finding it.
    - **Medium:**
      - The actions of our operatives have caused the \[this.GetSpeciesNamePlural\] to fear the night sky. They share spooky stories in hushed tones of mysterious lights in the sky and invaders from worlds beyond the stars.
    - **Low:**
      - The actions of our operatives have caused the \[this.GetSpeciesNamePlural\] to fear the night sky. Frightened by the stories spread by our operatives, the \[this.GetSpeciesNamePlural\] are looking upwards with great trepidation. They have begun to ask themselves if there may be other sentient life in the universe, lurking in the darkness.
    - **Fail text:**
      - The actions of our operatives have caused the \[this.GetSpeciesNamePlural\] to fear the night sky. They share spooky stories in hushed tones of mysterious lights in the sky and invaders from worlds beyond the stars.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source -> Target:**
  - +15 Add Awareness

## Options (2)

1. OK
2. OK

## Option 1 of 2: OK

Button text key: `OK`

### Shows if

The option is only shown if:

- **The source -> Target:**
  - Current Awareness Level: Full

### Effects

- ***Behind the scenes:***
  - Trigger event [first_contact.6000](https://www.stnewhorizons.org/ai/events/first_contact.6000.md)

### Triggers events

- [`first_contact.6000`](https://www.stnewhorizons.org/ai/events/first_contact.6000.md)

## Option 2 of 2: OK

Button text key: `OK`

### Shows if

The option is only shown if:

- **The source -> Target:**
  - **Not:** Current Awareness Level: Full

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source:**
  - **Spynetwork:**
    - **Add Spy Network Level On Success Effect:**
      - -15 VALUE
  - Destroy Espionage Operation: This

## Triggers (1)

Events this event fires:

- [`first_contact.6000`](https://www.stnewhorizons.org/ai/events/first_contact.6000.md) - from option 1

## Event Chain

Part of a chain of 9 events linked by triggering. Chain start: [Is There Life Out There?](https://www.stnewhorizons.org/ai/events/preftl_operation.1026.md) (`preftl_operation.1026`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Is There Life Out There?](https://www.stnewhorizons.org/ai/events/preftl_operation.1026.md) (`preftl_operation.1026`)
- depth 1: [`first_contact.6000`](https://www.stnewhorizons.org/ai/events/first_contact.6000.md)
- depth 2: [First Contact](https://www.stnewhorizons.org/ai/events/action.2.md) (`action.2`)
- depth 2: [Is There Life Out There?](https://www.stnewhorizons.org/ai/events/preftl_operation.1027.md) (`preftl_operation.1027`)
- depth 2: [Is There Life Out There?](https://www.stnewhorizons.org/ai/events/preftl_operation.1028.md) (`preftl_operation.1028`) <- **this event**
- depth 3: [Who Watches the Watchers?](https://www.stnewhorizons.org/ai/events/awareness.920.md) (`awareness.920`)
- depth 3: [Exposed!](https://www.stnewhorizons.org/ai/events/awareness.910.md) (`awareness.910`)
- depth 4: [`preftl.41`](https://www.stnewhorizons.org/ai/events/preftl.41.md)
- depth 4: [`awareness.900`](https://www.stnewhorizons.org/ai/events/awareness.900.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
