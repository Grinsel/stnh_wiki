# diplomatic.1010

- **Type:** Event
- **ID:** `diplomatic.1010`
- **Listed in:** [Events > diplomatic](https://www.stnewhorizons.org/ai/events/groups/diplomatic.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=diplomatic&selectedEvent=diplomatic.1010](https://www.stnewhorizons.org/events.html?namespace=diplomatic&selectedEvent=diplomatic.1010)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `diplomatic` (faction: generic, category: diplomacy, 34 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `diplomatic_events_2.txt`

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - **For any owned fleet where:**
    - The orbited body exists
    - The leader exists
    - **The orbited body:**
      - Is the same as Target "exercise location"

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - **Pick a random owned fleet:**
    - **Where:**
      - The orbited body exists
      - The leader exists
      - **The orbited body:**
        - Is the same as Target "exercise location"
    - **The leader:**
      - Remember this as target *"exercise_admiral"*
    - Remember this as target *"exercise_fleet"*
  - **Target "exercise neighbor":**
    - Trigger event [diplomatic.1020](https://www.stnewhorizons.org/ai/events/diplomatic.1020.md) after 60 days (random delay up to 30 days)
  - **Randomly choose one of:**
    - **25:**
      - Trigger event [diplomatic.1011](https://www.stnewhorizons.org/ai/events/diplomatic.1011.md)
    - **25:**
      - **Modifier:**
        - `factor = 0`
        - **Target "exercise fleet":**
          - Num Ships: fewer than 2
      - Trigger event [diplomatic.1012](https://www.stnewhorizons.org/ai/events/diplomatic.1012.md)
    - **25:**
      - Trigger event [diplomatic.1013](https://www.stnewhorizons.org/ai/events/diplomatic.1013.md)
    - **25:**
      - Trigger event [diplomatic.1014](https://www.stnewhorizons.org/ai/events/diplomatic.1014.md)

## Triggers (5)

Events this event fires:

- [Fleet Maneuvers: Collisions](https://www.stnewhorizons.org/ai/events/diplomatic.1011.md) (`diplomatic.1011`) - from the event's own effects (not a specific option)
- [Fleet Maneuvers: Ships Lost](https://www.stnewhorizons.org/ai/events/diplomatic.1012.md) (`diplomatic.1012`) - from the event's own effects (not a specific option)
- [Fleet Maneuvers: Promising Officer](https://www.stnewhorizons.org/ai/events/diplomatic.1013.md) (`diplomatic.1013`) - from the event's own effects (not a specific option)
- [Fleet Maneuvers: Public Interest](https://www.stnewhorizons.org/ai/events/diplomatic.1014.md) (`diplomatic.1014`) - from the event's own effects (not a specific option)
- [Intelligence on \[From.Owner.GetSpeciesName\] Maneuvers](https://www.stnewhorizons.org/ai/events/diplomatic.1020.md) (`diplomatic.1020`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 10 events linked by triggering. Chain start: [`diplomatic.1010`](https://www.stnewhorizons.org/ai/events/diplomatic.1010.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`diplomatic.1010`](https://www.stnewhorizons.org/ai/events/diplomatic.1010.md) <- **this event**
- depth 1: [Fleet Maneuvers: Collisions](https://www.stnewhorizons.org/ai/events/diplomatic.1011.md) (`diplomatic.1011`)
- depth 1: [Fleet Maneuvers: Ships Lost](https://www.stnewhorizons.org/ai/events/diplomatic.1012.md) (`diplomatic.1012`)
- depth 1: [Fleet Maneuvers: Promising Officer](https://www.stnewhorizons.org/ai/events/diplomatic.1013.md) (`diplomatic.1013`)
- depth 1: [Fleet Maneuvers: Public Interest](https://www.stnewhorizons.org/ai/events/diplomatic.1014.md) (`diplomatic.1014`)
- depth 1: [Intelligence on \[From.Owner.GetSpeciesName\] Maneuvers](https://www.stnewhorizons.org/ai/events/diplomatic.1020.md) (`diplomatic.1020`)
- depth 2: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/diplomatic.1021.md) (`diplomatic.1021`)
- depth 3: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/diplomatic.1022.md) (`diplomatic.1022`)
- depth 3: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/diplomatic.1023.md) (`diplomatic.1023`)
- depth 3: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/diplomatic.1024.md) (`diplomatic.1024`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
