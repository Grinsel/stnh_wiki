# STH_hero_ship.60

- **Type:** Event
- **ID:** `STH_hero_ship.60`
- **Listed in:** [Events > STH_hero_ship](https://www.stnewhorizons.org/ai/events/groups/sth-hero-ship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_ship&selectedEvent=STH_hero_ship.60](https://www.stnewhorizons.org/events.html?namespace=STH_hero_ship&selectedEvent=STH_hero_ship.60)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_ship` (faction: generic, category: misc, 25 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_hero_ship_events.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"united_federation_of_planets"* is set OR Is an Earth story empire
- The source exists
- Last Increased Tech: The Grand Experiment

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **For any owned ship where:**
    - Ship flag *"hero_ship_enterprise"* is set
- **Then do:**
  - **Pick a random owned ship:**
    - **Where:**
      - Ship flag *"hero_ship_enterprise"* is set
    - Trigger event [STH_hero_ship.61](https://www.stnewhorizons.org/ai/events/STH_hero_ship.61.md) after 10 days (random delay up to 10 days)
- **Otherwise:**
  - Trigger event [STH_hero_ship.60](https://www.stnewhorizons.org/ai/events/STH_hero_ship.60.md) after 30 days

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_tech_increased`

## Triggered By (3)

Events that fire this event:

- [`STH_hero_ship.60`](https://www.stnewhorizons.org/ai/events/STH_hero_ship.60.md) - via its own effects (not a specific option)
- [USS Enterprise Refit](https://www.stnewhorizons.org/ai/events/STH_hero_ship.61.md) (`STH_hero_ship.61`) - via option 2 "Hold off on the upgrade."
- [USS Enterprise NCC-1701 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.122.md) (`STH_shipyards.122`) - via option 1 "Understood."

## Triggers (2)

Events this event fires:

- [`STH_hero_ship.60`](https://www.stnewhorizons.org/ai/events/STH_hero_ship.60.md) - from the event's own effects (not a specific option)
- [USS Enterprise Refit](https://www.stnewhorizons.org/ai/events/STH_hero_ship.61.md) (`STH_hero_ship.61`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 9.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [The Enterprise-B](https://www.stnewhorizons.org/ai/events/STH_tng.50.md) (`STH_tng.50`)
- depth 5: [USS Enterprise NCC-1701-B Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.131.md) (`STH_shipyards.131`)
- depth 6: [Excelsior-Class Starship](https://www.stnewhorizons.org/ai/events/STH_shipyards.130.md) (`STH_shipyards.130`)
- depth 7: [Flagship Designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.100.md) (`STH_shipyards.100`)
- depth 8: [USS Enterprise Refit](https://www.stnewhorizons.org/ai/events/STH_hero_ship.61.md) (`STH_hero_ship.61`)
- depth 9: [`STH_hero_ship.60`](https://www.stnewhorizons.org/ai/events/STH_hero_ship.60.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
