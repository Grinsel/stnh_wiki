# The Weapon

- **Type:** Event
- **ID:** `STH_xindi_mechanic.26`
- **Listed in:** [Events > STH_xindi_mechanic](https://www.stnewhorizons.org/ai/events/groups/sth-xindi-mechanic.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_xindi_mechanic&selectedEvent=STH_xindi_mechanic.26](https://www.stnewhorizons.org/events.html?namespace=STH_xindi_mechanic&selectedEvent=STH_xindi_mechanic.26)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_xindi_mechanic` (faction: xindi, category: misc, 14 events)
- **Title:** The Weapon (text key `STH_xindi_mechanic.26.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_xindiProbe1` ([image](https://www.stnewhorizons.org/pictures/xindiProbe1.webp))
- **Source file:** `STH_xindi_mechanic.txt`

## Description

The Xindi species have united to produce a devastating weapon, with the best elements of each species integrated into the design. Once fully researched, we can build one of these weapons and unleash it on our foes.

## Trigger Conditions

The event can only fire if:

- Country flag *"xindi_council"* is set
- Has adopted tradition **The Council Traditions Finished**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"completed_xindi_weapon_complete"*

## Options (1)

1. To the glorious future.

## Option 1 of 1: To the glorious future.

Button text key: `STH_xindi_mechanic.26.a`

### Effects

- Add Research Option: Xindi Weapon Ship

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_tradition_picked`

## Flags set by this event

`completed_xindi_weapon_complete`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
