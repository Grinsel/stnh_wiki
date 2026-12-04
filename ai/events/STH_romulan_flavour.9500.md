# Questions in the Senate

- **Type:** Event
- **ID:** `STH_romulan_flavour.9500`
- **Listed in:** [Events > STH_romulan_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-romulan-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_romulan_flavour&selectedEvent=STH_romulan_flavour.9500](https://www.stnewhorizons.org/events.html?namespace=STH_romulan_flavour&selectedEvent=STH_romulan_flavour.9500)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_romulan_flavour` (faction: romulan, category: misc, 37 events)
- **Title:** Questions in the Senate (text key `STH_romulan_flavour.9500.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Location scope:** `root.capital_scope`
- **Picture:** `romulan_room` ([image](https://www.stnewhorizons.org/pictures/romulan_room.webp))
- **Source file:** `STH_romulan_flavour_events.txt`

## Description

Fragments of intelligence now connect the conflict with \[From.GetName\] to operations the Senate was never meant to see. The Praetor must contain the disclosure or permit discreet intermediaries to reduce the pressure.

## Trigger Conditions

The event can only fire if:

- Country flag *"romulan_star_empire"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Apply modifier **"Senate Pressure"** for 720 days

## Options (2)

1. Deny everything and close ranks.
2. Permit discreet intermediaries to act.

## Option 1 of 2: Deny everything and close ranks.

Button text key: `STH_romulan_flavour.9500.a`

### Effects

- Apply modifier **"Hardline War Posture"** for 720 days
- **Random Situation:**
  - **Where:**
    - Is Situation Type: War at a Crossroads
  - +8 Add Situation Progress

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 65`

## Option 2 of 2: Permit discreet intermediaries to act.

Button text key: `STH_romulan_flavour.9500.b`

### Effects

- Apply modifier **"Neutral Mediation"** for 720 days
- **Random Situation:**
  - **Where:**
    - Is Situation Type: War at a Crossroads
  - -18 Add Situation Progress

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 35`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
