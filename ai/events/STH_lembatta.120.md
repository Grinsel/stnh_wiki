# STH_lembatta.120

- **Type:** Event
- **ID:** `STH_lembatta.120`
- **Listed in:** [Events > STH_lembatta](https://www.stnewhorizons.org/ai/events/groups/sth-lembatta.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.120](https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.120)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_lembatta` (faction: generic, category: misc, 59 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_lembatta_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Country flag *"lembatta_site_wreck_field_complete"* is set
  - **Not:** Country flag *"lembatta_site_sable_moon_unlocked"* is set
  - **Not:** Country flag *"lembatta_site_sable_moon_complete"* is set
- **Then do:**
  - **Random Galaxy Planet:**
    - **Where:**
      - Has Carrier Flag: Lembatta Sable Moon
    - Remember this as target *"lembatta_site_target"*
    - **Enable special project:**
      - Name: Examine the Sable Moon
      - Location: This
      - Owner: Root
    - **Enable special project:**
      - Name: Examine the Sable Moon
      - Location: This
      - Owner: Root
  - Set country flag *"lembatta_site_sable_moon_unlocked"*

## Triggered By (2)

Events that fire this event:

- [Ghosts in the Red Lane](https://www.stnewhorizons.org/ai/events/STH_lembatta.30.md) (`STH_lembatta.30`) - via its own effects (not a specific option)
- [Fragments of the Lost](https://www.stnewhorizons.org/ai/events/STH_lembatta.102.md) (`STH_lembatta.102`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Fragments of the Lost](https://www.stnewhorizons.org/ai/events/STH_lembatta.102.md) (`STH_lembatta.102`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Fragments of the Lost](https://www.stnewhorizons.org/ai/events/STH_lembatta.102.md) (`STH_lembatta.102`)
- depth 1: [`STH_lembatta.120`](https://www.stnewhorizons.org/ai/events/STH_lembatta.120.md) <- **this event**
- depth 2: [Ghosts in the Red Lane](https://www.stnewhorizons.org/ai/events/STH_lembatta.30.md) (`STH_lembatta.30`)

## Flags set by this event

`lembatta_site_sable_moon_unlocked`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
