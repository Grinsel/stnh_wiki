# diplomatic.1

- **Type:** Event
- **ID:** `diplomatic.1`
- **Listed in:** [Events > diplomatic](https://www.stnewhorizons.org/ai/events/groups/diplomatic.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=diplomatic&selectedEvent=diplomatic.1](https://www.stnewhorizons.org/events.html?namespace=diplomatic&selectedEvent=diplomatic.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `diplomatic` (faction: generic, category: diplomacy, 34 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `diplomatic_events.txt`

## Trigger Conditions

The event can only fire if:

- *Never*
- Has **Xenophobe** ethic OR Has **Fanatic Xenophobe** ethic
- **For any owned fleet where:**
  - The leader exists
  - **The leader:**
    - Is Stnh Commander: **yes**
  - The star system exists
  - **The star system:**
    - space_owner exists
    - **Space Owner:**
      - Has communications with The root scope
      - **None of these:**
        - Is Country: ROOT
        - Is at war with ROOT
        - Is a subject/vassal

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned fleet:**
  - **Where:**
    - The leader exists
    - **The star system:**
      - space_owner exists
      - **Space Owner:**
        - Has communications with The root scope
        - **None of these:**
          - Is Country: ROOT
          - Is at war with ROOT
  - Remember this as target *"broadcasted_insult_fleet"*
  - **The leader:**
    - Remember this as target *"broadcasted_insult_leader"*
  - **The star system:**
    - **Space Owner:**
      - Trigger event [diplomatic.2](https://www.stnewhorizons.org/ai/events/diplomatic.2.md)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_decade_pulse_country`

## Triggers (1)

Events this event fires:

- [\[From.From.Owner.GetAdj\] Commander Insults Us](https://www.stnewhorizons.org/ai/events/diplomatic.2.md) (`diplomatic.2`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [`diplomatic.1`](https://www.stnewhorizons.org/ai/events/diplomatic.1.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`diplomatic.1`](https://www.stnewhorizons.org/ai/events/diplomatic.1.md) <- **this event**
- depth 1: [\[From.From.Owner.GetAdj\] Commander Insults Us](https://www.stnewhorizons.org/ai/events/diplomatic.2.md) (`diplomatic.2`)
- depth 2: [Commander Insults the \[From.GetSpeciesNamePlural\]](https://www.stnewhorizons.org/ai/events/diplomatic.3.md) (`diplomatic.3`)
- depth 2: [Commander Insults the \[From.GetSpeciesNamePlural\]](https://www.stnewhorizons.org/ai/events/diplomatic.4.md) (`diplomatic.4`)
- depth 3: [\[From.GetName\] Retires Commander](https://www.stnewhorizons.org/ai/events/diplomatic.5.md) (`diplomatic.5`)
- depth 3: [\[From.GetName\] Defends Commander](https://www.stnewhorizons.org/ai/events/diplomatic.7.md) (`diplomatic.7`)
- depth 3: [\[From.GetName\] Extradites Commander](https://www.stnewhorizons.org/ai/events/diplomatic.6.md) (`diplomatic.6`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
