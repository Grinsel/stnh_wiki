# Is There Life Out There?

- **Type:** Event
- **ID:** `preftl_operation.1027`
- **Listed in:** [Events > preftl_operation](https://www.stnewhorizons.org/ai/events/groups/preftl-operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl_operation&selectedEvent=preftl_operation.1027](https://www.stnewhorizons.org/events.html?namespace=preftl_operation&selectedEvent=preftl_operation.1027)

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
      - Thanks to the skilled work of our operatives, the \[this.GetSpeciesNamePlural\] are looking to the skies with an insatiable fascination. The bold efforts of our Spy Network operatives have helped the inhabitants of \[this.capital_scope.GetName\] to understand they are not alone in the universe. They are now ready, and willing to be contacted without risk of interstellar culture shock.
    - **High:**
      - Thanks to the skilled work of our operatives, the \[this.GetSpeciesNamePlural\] are looking to the skies with an insatiable fascination. Many are now certain they are not alone in the universe. They know the proof is within reach, and finding it is just a matter of time.
    - **Medium:**
      - Thanks to the skilled work of our operatives, the \[this.GetSpeciesNamePlural\] are looking to the skies with an insatiable fascination. They excitedly share stories of mysterious lights in the sky and visitors from worlds beyond the stars. Many rightfully believe the stories to be the truth.
    - **Low:**
      - Thanks to the skilled work of our operatives, the \[this.GetSpeciesNamePlural\] are looking to the skies with an insatiable fascination. Inspired and delighted by the stories spread by our operatives, the \[this.GetSpeciesNamePlural\] are turning their gaze to the sky. They are openly speculating on the existence of other sentient life in the universe.
    - **Fail text:**
      - Thanks to the skilled work of our operatives, the \[this.GetSpeciesNamePlural\] are looking to the skies with an insatiable fascination. They excitedly share stories of mysterious lights in the sky and visitors from worlds beyond the stars. Many rightfully believe the stories to be the truth.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source -> Target:**
  - +20 Add Awareness

## Options (2)

1. Excellent.
2. Excellent.

## Option 1 of 2: Excellent.

Button text key: `EXCELLENT`

### Shows if

The option is only shown if:

- **The source -> Target:**
  - Current Awareness Level: Full

### Effects

- ***Behind the scenes:***
  - Trigger event [first_contact.6000](https://www.stnewhorizons.org/ai/events/first_contact.6000.md)

### Triggers events

- [`first_contact.6000`](https://www.stnewhorizons.org/ai/events/first_contact.6000.md)

## Option 2 of 2: Excellent.

Button text key: `EXCELLENT`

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
- depth 2: [Is There Life Out There?](https://www.stnewhorizons.org/ai/events/preftl_operation.1027.md) (`preftl_operation.1027`) <- **this event**
- depth 2: [Is There Life Out There?](https://www.stnewhorizons.org/ai/events/preftl_operation.1028.md) (`preftl_operation.1028`)
- depth 3: [Who Watches the Watchers?](https://www.stnewhorizons.org/ai/events/awareness.920.md) (`awareness.920`)
- depth 3: [Exposed!](https://www.stnewhorizons.org/ai/events/awareness.910.md) (`awareness.910`)
- depth 4: [`preftl.41`](https://www.stnewhorizons.org/ai/events/preftl.41.md)
- depth 4: [`awareness.900`](https://www.stnewhorizons.org/ai/events/awareness.900.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
