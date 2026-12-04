# The path of the Aquatics

- **Type:** Event
- **ID:** `STH_xindi_mechanic.25`
- **Listed in:** [Events > STH_xindi_mechanic](https://www.stnewhorizons.org/ai/events/groups/sth-xindi-mechanic.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_xindi_mechanic&selectedEvent=STH_xindi_mechanic.25](https://www.stnewhorizons.org/events.html?namespace=STH_xindi_mechanic&selectedEvent=STH_xindi_mechanic.25)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_xindi_mechanic` (faction: xindi, category: misc, 14 events)
- **Title:** The path of the Aquatics (text key `STH_xindi_mechanic.25.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_xindiProbe1` ([image](https://www.stnewhorizons.org/pictures/xindiProbe1.webp))
- **Source file:** `STH_xindi_mechanic.txt`

## Description

The Aquatics would migrate many thousands of kilometres back on Xindus before the destruction of the homeworld. Once the Acquatics took to space their desire to travel great distances continued. Studies of the ancient spheres have allowed the Aquatics to master the vortexes and send the weapon great distances.

## Trigger Conditions

The event can only fire if:

- Country flag *"xindi_council"* is set
- Has adopted tradition **The Path of the Aquatics**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"completed_xindi_weapon_warp"*

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_xindi_mechanic.25.a`

### Effects

- **Give Technology:**
  - Tech: Subspace Traversal Matrix

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_tradition_picked`

## Flags set by this event

`completed_xindi_weapon_warp`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
