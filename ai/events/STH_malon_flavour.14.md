# Malon ship caught leaving flytipping

- **Type:** Event
- **ID:** `STH_malon_flavour.14`
- **Listed in:** [Events > STH_malon_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-malon-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_malon_flavour&selectedEvent=STH_malon_flavour.14](https://www.stnewhorizons.org/events.html?namespace=STH_malon_flavour&selectedEvent=STH_malon_flavour.14)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_malon_flavour` (faction: generic, category: misc, 17 events)
- **Title:** Malon ship caught leaving flytipping (text key `STH_malon_flavour.14.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_malonFreighe2` ([image](https://www.stnewhorizons.org/pictures/malon2.webp))
- **Source file:** `STH_malon_flavour_events.txt`

## Description

Our local patrols have caught the Malon's dumping waste in one of our systems \[dumping_location.GetName\] in a horrendous act of vandalism. We have already begun efforts to clean up the mess that has been left, including damage to any neighbouring planets. Our diplomatic and military leaders are standing by to respond.

## Trigger Conditions

The event can only fire if:

- Country flag *"malon_sanctity"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random system:**
  - **Where:**
    - Star flag *"dumping_location_2"* is set OR Star flag *"dumping_location_3"* is set
  - Remember this as target *"dumping_location"*

## Options (3)

1. Take no further action.
2. React with anger and threats.
3. Close our borders.

## Option 1 of 3: Take no further action.

Button text key: `STH_malon_flavour.14.a`

### Effects

- Set global flag *"malon_response_concerned"* (7 days)
- Apply opinion modifier *"opinion_concerned"* towards Target "malon sanctity"
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"malon_sanctity"* is set
    - Trigger event [STH_malon_flavour.15](https://www.stnewhorizons.org/ai/events/STH_malon_flavour.15.md) after 3 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`
- **Less likely (x0.33)** if
  - **Opinion Level:**
    - Who: Event Target:Malon Sanctity
    - Level: at most poor

### Triggers events

- [Foreign response to our actions](https://www.stnewhorizons.org/ai/events/STH_malon_flavour.15.md) (`STH_malon_flavour.15`)

### Flags set

`malon_response_concerned`

## Option 2 of 3: React with anger and threats.

Button text key: `STH_malon_flavour.14.b`

### Effects

- Set global flag *"malon_response_angry"* (7 days)
- Apply opinion modifier *"opinion_very_concerned"* towards Target "malon sanctity"
- **Add Casus Belli:**
  - Type: Cb Revenge
  - Who: Event Target:Malon Sanctity
  - `days = 360`

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`
- **Less likely (x0.33)** if
  - **Opinion Level:**
    - Who: Event Target:Malon Sanctity
    - Level: at most poor
- **More likely (x100)** if
  - **The owner:**
    - **Any one of:**
      - Has **Militarist** ethic
      - Has **Fanatic Militarist** ethic
      - Has **Fanatic Xenophobe** ethic
      - Has **Xenophobe** ethic
      - Has **Authoritarian** ethic
      - Has **Fanatic Authoritarian** ethic
      - Has **Genocidal** ethic

### Flags set

`malon_response_angry`

## Option 3 of 3: Close our borders.

Button text key: `STH_malon_flavour.14.c`

### Effects

- Set global flag *"malon_response_borders"* (7 days)
- **Set Closed Borders:**
  - Who: Event Target:Malon Sanctity
  - Status: **yes**

### Flags set

`malon_response_borders`

## Triggered By (1)

Events that fire this event:

- [`STH_malon_flavour.9`](https://www.stnewhorizons.org/ai/events/STH_malon_flavour.9.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Foreign response to our actions](https://www.stnewhorizons.org/ai/events/STH_malon_flavour.15.md) (`STH_malon_flavour.15`) - from option 1

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_malon_flavour.9`](https://www.stnewhorizons.org/ai/events/STH_malon_flavour.9.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_malon_flavour.9`](https://www.stnewhorizons.org/ai/events/STH_malon_flavour.9.md)
- depth 1: [Fleet caught dumping waste.](https://www.stnewhorizons.org/ai/events/STH_malon_flavour.13.md) (`STH_malon_flavour.13`)
- depth 1: [Malon ship caught leaving flytipping](https://www.stnewhorizons.org/ai/events/STH_malon_flavour.14.md) (`STH_malon_flavour.14`) <- **this event**
- depth 2: [Foreign response to our actions](https://www.stnewhorizons.org/ai/events/STH_malon_flavour.15.md) (`STH_malon_flavour.15`)

## Flags set by this event

`malon_response_angry`, `malon_response_borders`, `malon_response_concerned`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
