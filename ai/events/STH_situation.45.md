# Envoy Reaches Destination

- **Type:** Event
- **ID:** `STH_situation.45`
- **Listed in:** [Events > STH_situation](https://www.stnewhorizons.org/ai/events/groups/sth-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_situation&selectedEvent=STH_situation.45](https://www.stnewhorizons.org/events.html?namespace=STH_situation&selectedEvent=STH_situation.45)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_situation` (faction: generic, category: misc, 34 events)
- **Title:** Envoy Reaches Destination (text key `STH_situation.45.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationAndor` ([image](https://www.stnewhorizons.org/pictures/federationAndor.webp))
- **Source file:** `STH_situation_events.txt`

## Description

Our envoy has successfully reached the representatives of the Karemman Foundation, managing to forge a good opinion with one of the leading trading countries in the Gamma Quadrant.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Trade Route Planet
  - **The leader:**
    - +100 Add Experience
    - Gain trait: **Diplomat**

## Options (1)

1. Good News.

## Option 1 of 1: Good News.

Button text key: `STH_situation.45.a`

### Effects

- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Trade Route Planet
  - **The planet:**
    - Remove planet flag *"trade_route_planet"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"karemman_foundation"* is set
  - Apply opinion modifier *"opinion_large_boost"* towards Target "united federation of planets"

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
