# The power of the Arboreals

- **Type:** Event
- **ID:** `STH_xindi_mechanic.23`
- **Listed in:** [Events > STH_xindi_mechanic](https://www.stnewhorizons.org/ai/events/groups/sth-xindi-mechanic.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_xindi_mechanic&selectedEvent=STH_xindi_mechanic.23](https://www.stnewhorizons.org/events.html?namespace=STH_xindi_mechanic&selectedEvent=STH_xindi_mechanic.23)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_xindi_mechanic` (faction: xindi, category: misc, 14 events)
- **Title:** The power of the Arboreals (text key `STH_xindi_mechanic.23.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_xindiProbe1` ([image](https://www.stnewhorizons.org/pictures/xindiProbe1.webp))
- **Source file:** `STH_xindi_mechanic.txt`

## Description

The Arboreals have always been considered the laziest of the Xindi species, but don't let that appearance deceive. What the Arboreals don't know about the refinement of Kemocite is not worth knowing. The power core they have produced will power the weapon and the vessel that hosts it.

## Trigger Conditions

The event can only fire if:

- Country flag *"xindi_council"* is set
- Has adopted tradition **The Power of the Arboreals**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"completed_xindi_weapon_power_core"*

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_xindi_mechanic.23.a`

### Effects

- **Give Technology:**
  - Tech: Kemocite Fuel Reactor

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_tradition_picked`

## Flags set by this event

`completed_xindi_weapon_power_core`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
