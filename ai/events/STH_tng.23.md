# Disband Neutral Zone

- **Type:** Event
- **ID:** `STH_tng.23`
- **Listed in:** [Events > STH_tng](https://www.stnewhorizons.org/ai/events/groups/sth-tng.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tng&selectedEvent=STH_tng.23](https://www.stnewhorizons.org/events.html?namespace=STH_tng&selectedEvent=STH_tng.23)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_tng` (faction: generic, category: misc, 23 events)
- **Title:** Disband Neutral Zone (text key `STH_tng.23.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starMap` ([image](https://www.stnewhorizons.org/pictures/starMap.webp))
- **Source file:** `STH_tng_scenario_mechanics.txt`

## Description

The onset of War has effectively made the need for a Neutral Zone between our two states redundant. We must now decide whether to abolish the zone or leave it in place.

## Trigger Conditions

The event can only fire if:

- Country flag *"united_federation_of_planets"* is set OR Country flag *"romulan_star_empire"* is set
- Is at war with Target "united federation of planets" OR Is at war with Target "romulan star empire"
- **For any country where:**
  - Country type is **Neutral Zone**

## Options (2)

1. Disband Neutral Zone.
2. Leave Neutral Zone in place.

## Option 1 of 2: Disband Neutral Zone.

Button text key: `STH_tng.23.a`

### Effects

- **For every country:**
  - **Where:**
    - Country type is **Neutral Zone**
  - Destroy country: yes

## Option 2 of 2: Leave Neutral Zone in place.

Button text key: `STH_tng.23.b`

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 5`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_war_beginning`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
