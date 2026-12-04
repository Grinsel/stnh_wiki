# grand_archive.4570

- **Type:** Event
- **ID:** `grand_archive.4570`
- **Listed in:** [Events > grand_archive](https://www.stnewhorizons.org/ai/events/groups/grand-archive.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=grand_archive&selectedEvent=grand_archive.4570](https://www.stnewhorizons.org/events.html?namespace=grand_archive&selectedEvent=grand_archive.4570)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `grand_archive` (faction: generic, category: misc, 13 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `grand_archive_events.txt`

## Trigger Conditions

The event can only fire if:

- **For any system within borders where:**
  - Has Megastructure: Eternal Gallery and Archive
- **The source:**
  - **For any system within borders where:**
    - Has Megastructure: Eternal Gallery and Archive

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - **Every System Within Border:**
    - **Where:**
      - Has Megastructure: Eternal Gallery and Archive
    - **Every System Megastructure:**
      - **Where:**
        - Is Megastructure Type: Eternal Gallery and Archive
      - **If the following is true:**
        - The planet exists
      - **Then do:**
        - **The planet:**
          - Remove planet flag *"has_megastructure"*
      - Remove Megastructure: This
    - Remember this as target *"megastructure_system"*
- Trigger event [grand_archive.4555](https://www.stnewhorizons.org/ai/events/grand_archive.4555.md)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_subject_integrated`

## Triggers (1)

Events this event fires:

- [Grand Archive Dismantled](https://www.stnewhorizons.org/ai/events/grand_archive.4555.md) (`grand_archive.4555`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`grand_archive.4570`](https://www.stnewhorizons.org/ai/events/grand_archive.4570.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`grand_archive.4570`](https://www.stnewhorizons.org/ai/events/grand_archive.4570.md) <- **this event**
- depth 1: [Grand Archive Dismantled](https://www.stnewhorizons.org/ai/events/grand_archive.4555.md) (`grand_archive.4555`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
