# STH_vidiian_mechanics.102

- **Type:** Event
- **ID:** `STH_vidiian_mechanics.102`
- **Listed in:** [Events > STH_vidiian_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-vidiian-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_vidiian_mechanics&selectedEvent=STH_vidiian_mechanics.102](https://www.stnewhorizons.org/events.html?namespace=STH_vidiian_mechanics&selectedEvent=STH_vidiian_mechanics.102)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_vidiian_mechanics` (faction: vidiian, category: misc, 8 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_vidiian_mechanics.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"vidiian_sodality"* is set
- **Any Owned Pop Group:**
  - Has trait **Organic**
  - **Has Citizenship Type:**
    - Type: Slaves
  - **Has Slavery Type:**
    - Type: Orderlies
  - **Not:** Species class is **Humanoid**
  - **Not:** Has active modifier **Research Subject**
- **Not:** Global flag *"phageCure"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **For every owned planet:**
  - **Where:**
    - **Any Owned Pop Group:**
      - Has trait **Organic**
      - **Not:** Species class is **Humanoid**
      - **Has Citizenship Type:**
        - Type: Slaves
      - **Has Slavery Type:**
        - Type: Orderlies
      - **Not:** Has active modifier **Research Subject**
  - **Randomly choose one of:**
    - **50:**
    - **50:**
      - Remember this as target *"vidiianOrganHarvesting_organ_storage_pop_planet"*
      - **Random Owned Pop Group:**
        - **Where:**
          - Has trait **Organic**
          - **Has Citizenship Type:**
            - Type: Slaves
          - **Has Slavery Type:**
            - Type: Orderlies
          - **Not:** Species class is **Humanoid**
          - **Not:** Has active modifier **Research Subject**
        - Remember this as target *"vidiianOrganHarvesting_organ_storage_pop"*
      - **If the following is true:**
        - The owner exists
      - **Then do:**
        - **The owner:**
          - Trigger event [STH_vidiian_mechanics.103](https://www.stnewhorizons.org/ai/events/STH_vidiian_mechanics.103.md) after 7 days (random delay up to 31 days)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_yearly_pulse_country`

## Triggers (1)

Events this event fires:

- [We have exhausted a group of organ donors...](https://www.stnewhorizons.org/ai/events/STH_vidiian_mechanics.103.md) (`STH_vidiian_mechanics.103`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_vidiian_mechanics.102`](https://www.stnewhorizons.org/ai/events/STH_vidiian_mechanics.102.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_vidiian_mechanics.102`](https://www.stnewhorizons.org/ai/events/STH_vidiian_mechanics.102.md) <- **this event**
- depth 1: [We have exhausted a group of organ donors...](https://www.stnewhorizons.org/ai/events/STH_vidiian_mechanics.103.md) (`STH_vidiian_mechanics.103`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
