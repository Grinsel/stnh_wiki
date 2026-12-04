# Enterprise Destroyed

- **Type:** Event
- **ID:** `STH_federation_story.911`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.911](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.911)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** Enterprise Destroyed (text key `STH_federation_story.911.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_exploding_ship` ([image](https://www.stnewhorizons.org/pictures/exploding_ship.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

A huge explosion rocks the powerful Enterprise, as a cascade of explosions travels down the spine of the vessel causing fatal damage to the ship.

As the hull is wracked with further explosions the dying ship gives one final lurch and explodes in a fierce ball of white light.

## Trigger Conditions

The event can only fire if:

- The source exists
- Target "AugmentsCountryKhan" exists
- **FromFromFrom:**
  - Ship flag *"kelvin_enterprise"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "STH_federation_story.911 - USS Enterprise Destroyed"*
- **The source:**
  - Set country flag *"uss_enterprise_alt_destroyed"*

## Options (1)

1. An unfortunate loss.

## Option 1 of 1: An unfortunate loss.

Button text key: `STH_federation_story.911.a`

### Effects

- Gain Influence -20, Trained Officers -35

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_ship_destroyed_victim`

## Flags set by this event

`uss_enterprise_alt_destroyed`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
