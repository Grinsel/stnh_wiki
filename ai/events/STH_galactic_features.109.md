# The Swarm

- **Type:** Event
- **ID:** `STH_galactic_features.109`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.109](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.109)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** The Swarm (text key `STH_galactic_features.109.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_altamid_2` ([image](https://www.stnewhorizons.org/pictures/altamid2.webp))
- **Source file:** `STH_galactic_features_events.txt`

## Description

After the defeat of the \[FromFrom.GetName\] by the \[FromFromFrom.GetName\], analysts on \[Root.Capital.GetName\] have identified a key weakness in the swarm's coordination. A high amplitude transmission could in theory disrupt the swarm entirely.

## Trigger Conditions

The event can only fire if:

- FROM exists
- **FROM:**
  - Country type is **Altamid**
- **FROMFROM:**
  - Ship class is **Military Ship**
- Is a normal country
- **Not:** Has Special Project: Disrupting The Swarm

## Options (1)

1. Research the effect.

## Option 1 of 1: Research the effect.

Button text key: `STH_galactic_features.109.a`

### Effects

- **Enable special project:**
  - Name: Disrupting The Swarm
  - Owner: Root
  - Location: Root.Capital Scope

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_space_battle_lost`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
