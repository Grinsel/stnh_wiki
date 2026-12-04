# Sabotaging the Swarm

- **Type:** Event
- **ID:** `STH_galactic_features.111`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.111](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.111)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** Sabotaging the Swarm (text key `STH_galactic_features.111.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_altamid_3` ([image](https://www.stnewhorizons.org/pictures/altamid3.webp))
- **Source file:** `STH_galactic_features_events.txt`

## Description

The \[FromFrom.GetName\] has engaged the \[FromFromFrom.GetName\], with the effects of the swarm disruption transmission working as expected.

Damage against the swarm is significantly increased.

## Trigger Conditions

The event can only fire if:

- FROM exists
- **FROM:**
  - Country type is **Altamid**
- **FROMFROM:**
  - Ship class is **Military Ship**
- Is a normal country
- Has active modifier **Altamid Swarm Disruptor**

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `STH_galactic_features.111.a`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_entering_battle`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
