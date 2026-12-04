# crisis.4098

- **Type:** Event
- **ID:** `crisis.4098`
- **Listed in:** [Events > crisis](https://www.stnewhorizons.org/ai/events/groups/crisis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=crisis&selectedEvent=crisis.4098](https://www.stnewhorizons.org/events.html?namespace=crisis&selectedEvent=crisis.4098)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `crisis` (faction: generic, category: crisis, 23 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `nemesis_crisis_events.txt`

## Trigger Conditions

The event can only fire if:

- *Never*

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remove country flag *"declared_crisis"*
- Remember this as target *"former_crisis"*
- **Random War:**
  - **Where:**
    - **Using War Goal:**
      - Type: Wg Declared Crisis
      - Owner: Event Target:Former Crisis
  - **Every War Participant:**
    - **Where:**
      - **Not:** Is the same as Target "former crisis"
    - Trigger event [crisis.4110](https://www.stnewhorizons.org/ai/events/crisis.4110.md)
  - **Every War Participant:**
    - **The previous scope:**
      - Remove War Participant: Prev
- Trigger event [crisis.4111](https://www.stnewhorizons.org/ai/events/crisis.4111.md)

## Triggers (2)

Events this event fires:

- [Crisis Repealed](https://www.stnewhorizons.org/ai/events/crisis.4110.md) (`crisis.4110`) - from the event's own effects (not a specific option)
- [Crisis Repealed](https://www.stnewhorizons.org/ai/events/crisis.4111.md) (`crisis.4111`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`crisis.4098`](https://www.stnewhorizons.org/ai/events/crisis.4098.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`crisis.4098`](https://www.stnewhorizons.org/ai/events/crisis.4098.md) <- **this event**
- depth 1: [Crisis Repealed](https://www.stnewhorizons.org/ai/events/crisis.4110.md) (`crisis.4110`)
- depth 1: [Crisis Repealed](https://www.stnewhorizons.org/ai/events/crisis.4111.md) (`crisis.4111`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
