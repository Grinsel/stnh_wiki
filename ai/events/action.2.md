# First Contact

- **Type:** Event
- **ID:** `action.2`
- **Listed in:** [Events > action](https://www.stnewhorizons.org/ai/events/groups/action.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.2](https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.2)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `action` (faction: generic, category: misc, 78 events)
- **Title:** First Contact (text key `action.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Location scope:** `event_target:contact_empire.capital_scope`
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `on_action_events.txt`

## Description (6 variants)

The event text has 6 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 6

What is the meaning of this? Who are you? You deceive us, surely. Aliens do not exist!

**Condition** (this text is used if):

- **Target "contact empire":**
  - Country type is **Primitive**
  - Current Awareness Level: None

## Description variant 2 of 6

Amazing! Visitors from the stars? Well, this is certainly unexpected. You've caught us at a bit of a disadvantage.

**Condition** (this text is used if):

- **Target "contact empire":**
  - Country type is **Primitive**
  - Current Awareness Level: Low

## Description variant 3 of 6

Visitors from another world? We always thought there must be other sentient beings out there, but even so this feels monumental! We're unsure what the custom is here.

**Condition** (this text is used if):

- **Target "contact empire":**
  - Country type is **Primitive**
  - Current Awareness Level: Medium

## Description variant 4 of 6

For ages we have waited to make contact. In such a vast and wondrous galaxy, we knew there must be others like ourselves.

**Condition** (this text is used if):

- **Target "contact empire":**
  - Country type is **Primitive**
  - Current Awareness Level: High

## Description variant 5 of 6

So! At long last you've decided to reveal yourselves. You've been observing our world for some time, haven't you?

**Condition** (this text is used if):

- **Target "contact empire":**
  - Country type is **Primitive**
  - Current Awareness Level: Full
  - **Not:** Country flag *"pre_ftl_initiating_contact"* is set

## Description variant 6 of 6

Ah, there you are! We've been waiting for you to initiate contact for so long, we decided to make the first move. What happens now?

**Condition** (this text is used if):

- **Target "contact empire":**
  - Country type is **Primitive**
  - Current Awareness Level: Full
  - Country flag *"pre_ftl_initiating_contact"* is set

## Trigger Conditions

The event can only fire if:

- Is player-controlled
- **Target "contact empire":**
  - Country type is **Primitive**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Target "contact empire":**
  - Remember this as target *"contact_speaker"*

## Options (11)

1. Greetings, friends.
2. Hideous creatures... Your visage sickens us.
3. Divine greetings upon you and your world.
4. Greetings, comrades.
5. We will bring order to your chaotic existence. Stand by.
6. We come in peace.
7. We are more alike than you realize.
8. You believe yourself an advanced civilization? How quaint.
9. We are one. You are many.
10. We are one. You also are one. Now, there are two.
11. We hope to build a profitable relationship with you.

## Option 1 of 11: Greetings, friends.

Button text key: `action.2.a`

### Shows if

The option is only shown if:

- Is Xenophile

## Option 2 of 11: Hideous creatures... Your visage sickens us.

Button text key: `action.2.b`

### Shows if

The option is only shown if:

- Is Xenophobe

## Option 3 of 11: Divine greetings upon you and your world.

Button text key: `action.2.c`

### Shows if

The option is only shown if:

- Is Spiritualist

## Option 4 of 11: Greetings, comrades.

Button text key: `action.2.d`

### Shows if

The option is only shown if:

- Is Materialist

## Option 5 of 11: We will bring order to your chaotic existence. Stand by.

Button text key: `action.2.e`

### Shows if

The option is only shown if:

- Is Militarist

## Option 6 of 11: We come in peace.

Button text key: `action.2.f`

### Shows if

The option is only shown if:

- Is Pacifist

## Option 7 of 11: We are more alike than you realize.

Button text key: `action.2.g`

### Shows if

The option is only shown if:

- Is Egalitarian

## Option 8 of 11: You believe yourself an advanced civilization? How quaint.

Button text key: `action.2.h`

### Shows if

The option is only shown if:

- Has **Authoritarian** ethic OR Has **Fanatic Authoritarian** ethic

## Option 9 of 11: We are one. You are many.

Button text key: `action.2.i`

### Shows if

The option is only shown if:

- Has **Gestalt Consciousness** ethic

## Option 10 of 11: We are one. You also are one. Now, there are two.

Button text key: `action.2.j`

### Shows if

The option is only shown if:

- Has **Gestalt Consciousness** ethic
- **Target "contact empire":**
  - Has **Gestalt Consciousness** ethic

## Option 11 of 11: We hope to build a profitable relationship with you.

Button text key: `action.2.k`

### Shows if

The option is only shown if:

- Has authority type **Corporate**

## After Effects

Executed after the player has picked an option (whichever it is):

- Gain 100 intel on Target "contact empire"
- **Target "contact empire":**
  - +100 Set Awareness
  - **The capital planet:**
    - **Observation Outpost:**
      - Set Mission: No Observation

## Triggered By (3)

Events that fire this event:

- [Exposed!](https://www.stnewhorizons.org/ai/events/awareness.910.md) (`awareness.910`) - via option 1 "Unfortunate."
- [Who Watches the Watchers?](https://www.stnewhorizons.org/ai/events/awareness.920.md) (`awareness.920`) - via option 1 "Acknowledged."
- [`first_contact.6000`](https://www.stnewhorizons.org/ai/events/first_contact.6000.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 9 events linked by triggering. Chain start: [Is There Life Out There?](https://www.stnewhorizons.org/ai/events/preftl_operation.1026.md) (`preftl_operation.1026`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Is There Life Out There?](https://www.stnewhorizons.org/ai/events/preftl_operation.1026.md) (`preftl_operation.1026`)
- depth 1: [`first_contact.6000`](https://www.stnewhorizons.org/ai/events/first_contact.6000.md)
- depth 2: [First Contact](https://www.stnewhorizons.org/ai/events/action.2.md) (`action.2`) <- **this event**
- depth 2: [Is There Life Out There?](https://www.stnewhorizons.org/ai/events/preftl_operation.1027.md) (`preftl_operation.1027`)
- depth 2: [Is There Life Out There?](https://www.stnewhorizons.org/ai/events/preftl_operation.1028.md) (`preftl_operation.1028`)
- depth 3: [Who Watches the Watchers?](https://www.stnewhorizons.org/ai/events/awareness.920.md) (`awareness.920`)
- depth 3: [Exposed!](https://www.stnewhorizons.org/ai/events/awareness.910.md) (`awareness.910`)
- depth 4: [`preftl.41`](https://www.stnewhorizons.org/ai/events/preftl.41.md)
- depth 4: [`awareness.900`](https://www.stnewhorizons.org/ai/events/awareness.900.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
