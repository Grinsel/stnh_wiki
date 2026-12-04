# sth_krenim_flavour.60

- **Type:** Event
- **ID:** `sth_krenim_flavour.60`
- **Listed in:** [Events > sth_krenim_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-krenim-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_krenim_flavour&selectedEvent=sth_krenim_flavour.60](https://www.stnewhorizons.org/events.html?namespace=sth_krenim_flavour&selectedEvent=sth_krenim_flavour.60)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_krenim_flavour` (faction: generic, category: misc, 23 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_krenim_flavour_events.txt`

## Trigger Conditions

The event can only fire if:

- Is a normal country
- **None of these:**
  - Country flag *"time_ship_frequency_cooldown"* is set
  - Has Special Project: Investigate Chroniton Frequency
- **FROM:**
  - Country flag *"krenim_imperium"* is set
- **FromFromFrom:**
  - **For any owned ship where:**
    - Ship size is **Time Ship**
    - **Not:** Has active modifier **Chroniton Frequency Decrypted**
- **FromFrom:**
  - Ship class is **Military Ship**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **90:**
  - **10:**
    - Trigger event [sth_krenim_flavour.61](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.61.md) after 4 days

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_destroyed_victim`

## Triggers (1)

Events this event fires:

- [Chroniton Frequency Detected](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.61.md) (`sth_krenim_flavour.61`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`sth_krenim_flavour.60`](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.60.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`sth_krenim_flavour.60`](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.60.md) <- **this event**
- depth 1: [Chroniton Frequency Detected](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.61.md) (`sth_krenim_flavour.61`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
