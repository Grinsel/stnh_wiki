# STH_redemption.51

- **Type:** Event
- **ID:** `STH_redemption.51`
- **Listed in:** [Events > STH_redemption](https://www.stnewhorizons.org/ai/events/groups/sth-redemption.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.51](https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.51)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_redemption` (faction: klingon, category: misc, 74 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_redemption_events.txt`

## Trigger Conditions

The event can only fire if:

- Global flag *"redemption_event_attack_1"* is set
- **From:**
  - Country flag *"gowron_sympathisers_country"* is set OR Country flag *"duras_sympathisers_country"* is set
- **FromFromFrom:**
  - Country flag *"gowron_sympathisers_country_fleet"* is set OR Country flag *"duras_sympathisers_country_fleet"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"gowron_sympathisers_country"* is set OR Country flag *"duras_sympathisers_country"* is set
  - Destroy country: yes
- **For every country:**
  - **Where:**
    - Country flag *"united_federation_of_planets"* is set OR Country flag *"klingon_empire"* is set
  - Trigger event [STH_redemption.52](https://www.stnewhorizons.org/ai/events/STH_redemption.52.md) after 1 days
- **FromFrom:**
  - **If the following is true:**
    - The leader exists
  - **Then do:**
    - **The leader:**
      - +250 Add Experience

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_destroyed_perp`

## Triggers (1)

Events this event fires:

- [Rebel Fleet Destroyed](https://www.stnewhorizons.org/ai/events/STH_redemption.52.md) (`STH_redemption.52`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_redemption.51`](https://www.stnewhorizons.org/ai/events/STH_redemption.51.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_redemption.51`](https://www.stnewhorizons.org/ai/events/STH_redemption.51.md) <- **this event**
- depth 1: [Rebel Fleet Destroyed](https://www.stnewhorizons.org/ai/events/STH_redemption.52.md) (`STH_redemption.52`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
