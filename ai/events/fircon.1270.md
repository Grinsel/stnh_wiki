# fircon.1270

- **Type:** Event
- **ID:** `fircon.1270`
- **Listed in:** [Events > fircon](https://www.stnewhorizons.org/ai/events/groups/fircon.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=fircon&selectedEvent=fircon.1270](https://www.stnewhorizons.org/events.html?namespace=fircon&selectedEvent=fircon.1270)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `fircon` (faction: generic, category: misc, 18 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `first_contact_dlc_events.txt`

## Trigger Conditions

The event can only fire if:

- Has First Contact Dlc: **yes**
- **The owner:**
  - **Not:** Country flag *"fircon_1270_fired"* is set
  - **Pre Ftl In Age Is Observed With:**
    - Age: Stone Age
    - Missions:: Specimen Collection

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Set country flag *"fircon_1270_fired"*
  - Remember this as target *"pre_ftl_country"*
  - **The species:**
    - Remember this as target *"pre_ftl_species"*
  - **The capital planet:**
    - Remember this as target *"pre_ftl_planet"*
    - **Observation Outpost Owner:**
      - Remember this as target *"observing_empire"*
      - Trigger event [fircon.1271](https://www.stnewhorizons.org/ai/events/fircon.1271.md) (random delay up to 25 days)

## Triggers (1)

Events this event fires:

- [Cave Paintings!](https://www.stnewhorizons.org/ai/events/fircon.1271.md) (`fircon.1271`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`fircon.1270`](https://www.stnewhorizons.org/ai/events/fircon.1270.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`fircon.1270`](https://www.stnewhorizons.org/ai/events/fircon.1270.md) <- **this event**
- depth 1: [Cave Paintings!](https://www.stnewhorizons.org/ai/events/fircon.1271.md) (`fircon.1271`)

## Flags set by this event

`fircon_1270_fired`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
