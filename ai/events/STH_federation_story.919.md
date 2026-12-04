# A No-Win Scenario

- **Type:** Event
- **ID:** `STH_federation_story.919`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.919](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.919)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** A No-Win Scenario (text key `STH_federation_story.919.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_reliant` ([image](https://www.stnewhorizons.org/pictures/reliant.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

The Federation have been defeated here at the hands of the superior race. Now is time to use Genesis to carve our future.

## Trigger Conditions

The event can only fire if:

- Global flag *"khans_war_wok"* is set
- The source exists
- Country flag *"AugmentsCountryKhan"* is set
- **FromFromFrom:**
  - Ship flag *"wrath_of_khan_fed_ship"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "STH_federation_story.920 - USS WOK Hero Destroyed"*
- **The source:**
  - Trigger event [STH_federation_story.920](https://www.stnewhorizons.org/ai/events/STH_federation_story.920.md)
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Wok Planet
  - Change Pc: Class M (Gaia)
  - Transfer ownership to: Target "AugmentsCountryKhan"
  - Apply modifier **"The Genesis Planet"** for -1 days
  - Build: **Administration Complex**
  - Build: **Data Node**
  - Build: **Alloy Foundries**
  - Build: **Civilian Industrial Centre**
  - Build: **Frontier Hospital**
  - Add district: **City**
  - Set Capital: **yes**
  - Rename to **"Genesis Planet"**
  - **The star system -> Starbase:**
    - Transfer ownership to: Target "AugmentsCountryKhan"
- +0.015 Create Fleet From Naval Cap
- **The newly created fleet:**
  - Set Location: Event Target:Wok Planet

## Options (1)

1. Deploy Genesis.

## Option 1 of 1: Deploy Genesis.

Button text key: `STH_federation_story.919.a`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_destroyed_perp`

## Triggers (1)

Events this event fires:

- [Khhhaaaaaaaaan](https://www.stnewhorizons.org/ai/events/STH_federation_story.920.md) (`STH_federation_story.920`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [A No-Win Scenario](https://www.stnewhorizons.org/ai/events/STH_federation_story.919.md) (`STH_federation_story.919`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [A No-Win Scenario](https://www.stnewhorizons.org/ai/events/STH_federation_story.919.md) (`STH_federation_story.919`) <- **this event**
- depth 1: [Khhhaaaaaaaaan](https://www.stnewhorizons.org/ai/events/STH_federation_story.920.md) (`STH_federation_story.920`)
- depth 2: [The Needs Of The Many](https://www.stnewhorizons.org/ai/events/STH_federation_story.921.md) (`STH_federation_story.921`)
- depth 3: [Human Augments](https://www.stnewhorizons.org/ai/events/STH_federation_story.922.md) (`STH_federation_story.922`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
