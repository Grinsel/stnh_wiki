# Explosives

- **Type:** Event
- **ID:** `preftl.500`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.500](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.500)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `preftl` (faction: generic, category: misc, 111 events)
- **Title:** Explosives (text key `preftl.500.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_medieval_alien_civilization` ([image](https://www.stnewhorizons.org/pictures/medieval_alien_civilization.webp))
- **Source file:** `first_contact_dlc_situation_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

The \[GetPreFTLLower\] alien civilization on \[From.Capital.GetName\] has discovered how to make use of simple, chemical reactions to produce explosive force. This has revolutionized warfare, with large cannons rendering many of their citadels obsolete.

The use of explosives has also benefited their engineering projects, as troublesome obstacles can now be more easily removed. Even now, their chemists are experimenting with creative applications of this technology.

**Condition** (this text is used if):

- **The source -> The owner:**
  - Is not a Gestalt Consciousness

## Description variant 2 of 2

The \[GetPreFTLLower\] hives on \[From.Capital.GetName\] have discovered how to make use of simple, chemical reactions to produce explosive force. Conflict between competing hives has been revolutionized, with large cannons rendering many physical defenses obsolete.

The use of explosives has also benefited engineering projects, as troublesome obstacles can now be more easily removed. Even now, the hives are experimenting with creative new applications of this technology.

**Condition** (this text is used if):

- **The source -> The owner:**
  - Is a Gestalt Consciousness

## Options (1)

1. We shall see how they use it.

## Option 1 of 1: We shall see how they use it.

Button text key: `preftl.500.a`

## Triggered By (1)

Events that fire this event:

- [`preftl.499`](https://www.stnewhorizons.org/ai/events/preftl.499.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 30 events linked by triggering. Chain start: [`preftl.0`](https://www.stnewhorizons.org/ai/events/preftl.0.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`preftl.0`](https://www.stnewhorizons.org/ai/events/preftl.0.md)
- depth 1: [`preftl.499`](https://www.stnewhorizons.org/ai/events/preftl.499.md)
- depth 2: [Explosives](https://www.stnewhorizons.org/ai/events/preftl.500.md) (`preftl.500`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
