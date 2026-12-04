# STH_klingon_houses.350

- **Type:** Event
- **ID:** `STH_klingon_houses.350`
- **Listed in:** [Events > STH_klingon_houses](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-houses.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_houses&selectedEvent=STH_klingon_houses.350](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_houses&selectedEvent=STH_klingon_houses.350)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_klingon_houses` (faction: klingon, category: misc, 88 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_klingon_houses.txt`

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - Is Great House Country: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Remember this as target *"greatHouseBuilder"*
- **The star system:**
  - **Every Fleet In System:**
    - **Where:**
      - **For any owned ship where:**
        - Ship class is **Starbase**
    - Remember this as target *"greatHouseStarbase"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - Trigger event [STH_klingon_houses.351](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.351.md) after 1 days

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_building_starbase_outpost`

## Triggers (1)

Events this event fires:

- [A Great House Claims a New System](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.351.md) (`STH_klingon_houses.351`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_klingon_houses.350`](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.350.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_klingon_houses.350`](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.350.md) <- **this event**
- depth 1: [A Great House Claims a New System](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.351.md) (`STH_klingon_houses.351`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
