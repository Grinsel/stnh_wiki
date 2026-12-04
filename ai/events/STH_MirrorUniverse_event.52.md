# Alliance Proposal

- **Type:** Event
- **ID:** `STH_MirrorUniverse_event.52`
- **Listed in:** [Events > STH_MirrorUniverse_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.52](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.52)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_MirrorUniverse_event` (faction: mirror, category: misc, 98 events)
- **Title:** none in the event data; the wiki's event list names it after the localisation key `STH_MirrorUniverse_event.52.name`
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_MirrorUniverse_events.txt`

## Trigger Conditions

The event can only fire if:

- Target "tholianBasePos" exists
- **The owner:**
  - Is Researching Special Project: Capture Starship

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "MU 52 fired"*
- **If the following is true:**
  - **Not all of these:**
    - **The leader:**
      - Has trait **Legendary Admiral**
    - **The fleet:**
      - Fleet flag *"flag_ship"* is set
- **Then do:**
  - **The owner:**
    - Trigger event [STH_MirrorUniverse_event.53](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.53.md)
- **Otherwise:**
  - **The owner:**
    - Set country flag *"DefiantFlagshipHeroSuccess"*

## Triggers (1)

Events this event fires:

- [The Mirror Darkens](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.53.md) (`STH_MirrorUniverse_event.53`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Alliance Proposal](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.52.md) (`STH_MirrorUniverse_event.52`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Alliance Proposal](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.52.md) (`STH_MirrorUniverse_event.52`) <- **this event**
- depth 1: [The Mirror Darkens](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.53.md) (`STH_MirrorUniverse_event.53`)

## Flags set by this event

`DefiantFlagshipHeroSuccess`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
