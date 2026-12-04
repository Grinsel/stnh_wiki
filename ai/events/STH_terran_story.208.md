# Vengeance destroyed

- **Type:** Event
- **ID:** `STH_terran_story.208`
- **Listed in:** [Events > STH_terran_story](https://www.stnewhorizons.org/ai/events/groups/sth-terran-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_terran_story&selectedEvent=STH_terran_story.208](https://www.stnewhorizons.org/events.html?namespace=STH_terran_story&selectedEvent=STH_terran_story.208)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_terran_story` (faction: mirror, category: story, 29 events)
- **Title:** Vengeance destroyed (text key `STH_terran_story.208.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_exploding_ship` ([image](https://www.stnewhorizons.org/pictures/exploding_ship.webp))
- **Source file:** `STH_terran_story_events.txt`

## Description

The battle was intense, but at the end of it the USS Vengeance from another universe and timeline lay in ruins, unable to withstand the combined forces of the mighty Terran Empire. There are now two choices of what can be done with the Vengeance wreckage:

Capture and Repair the USS Vengeance and return it to full strength in service of the Empire.

Break the ship down and reverse engineer the design By breaking down the ship we will be able to build more vessels of this type, not as powerful but still able to serve the empire.

## Trigger Conditions

The event can only fire if:

- The source exists
- **The source:**
  - Country flag *"AugmentsCountrymirror"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "STH_terran_story.208 - Vengeance Destroyed"*
- **The source:**
  - Destroy country: yes

## Options (2)

1. Capture and Repair the USS Vengeance.
2. Reverse engineer the design.

## Option 1 of 2: Capture and Repair the USS Vengeance.

Button text key: `STH_terran_story.208.a`

### Effects

- Trigger event [STH_terran_story.209](https://www.stnewhorizons.org/ai/events/STH_terran_story.209.md) after 30 days (random delay up to 10 days)

### Triggers events

- [USS Vengeance ready to return to service](https://www.stnewhorizons.org/ai/events/STH_terran_story.209.md) (`STH_terran_story.209`)

## Option 2 of 2: Reverse engineer the design.

Button text key: `STH_terran_story.208.b`

### Effects

- Add Research Option: Vengeance reverse engineering

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_destroyed_perp`

## Triggers (1)

Events this event fires:

- [USS Vengeance ready to return to service](https://www.stnewhorizons.org/ai/events/STH_terran_story.209.md) (`STH_terran_story.209`) - from option 1

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Vengeance destroyed](https://www.stnewhorizons.org/ai/events/STH_terran_story.208.md) (`STH_terran_story.208`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Vengeance destroyed](https://www.stnewhorizons.org/ai/events/STH_terran_story.208.md) (`STH_terran_story.208`) <- **this event**
- depth 1: [USS Vengeance ready to return to service](https://www.stnewhorizons.org/ai/events/STH_terran_story.209.md) (`STH_terran_story.209`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
