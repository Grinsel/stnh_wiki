# STH_shipyards.1000

- **Type:** Event
- **ID:** `STH_shipyards.1000`
- **Listed in:** [Events > STH_shipyards](https://www.stnewhorizons.org/ai/events/groups/sth-shipyards.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.1000](https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.1000)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_shipyards` (faction: generic, category: misc, 125 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_naval_shipyards_events.txt`

## Trigger Conditions

The event can only fire if:

- Last Increased Tech: Constitution & Federation Class Heavy Cruisers OR Last Increased Tech: The Grand Experiment OR Last Increased Tech: Exploration Cruiser Blueprints OR Last Increased Tech: The Galaxy Project OR Last Increased Tech: Streamlined Hull Design

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Graphical Culture: In Federation
- **Then do:**
  - Trigger event [STH_shipyards.1001](https://www.stnewhorizons.org/ai/events/STH_shipyards.1001.md) after 3 days

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_tech_increased`

## Triggers (1)

Events this event fires:

- [Utopia Planitia Fleet Yards](https://www.stnewhorizons.org/ai/events/STH_shipyards.1001.md) (`STH_shipyards.1001`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_shipyards.1000`](https://www.stnewhorizons.org/ai/events/STH_shipyards.1000.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_shipyards.1000`](https://www.stnewhorizons.org/ai/events/STH_shipyards.1000.md) <- **this event**
- depth 1: [Utopia Planitia Fleet Yards](https://www.stnewhorizons.org/ai/events/STH_shipyards.1001.md) (`STH_shipyards.1001`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
