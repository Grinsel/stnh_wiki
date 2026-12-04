# A gift from the future

- **Type:** Event
- **ID:** `STH_xindi_mechanic.20`
- **Listed in:** [Events > STH_xindi_mechanic](https://www.stnewhorizons.org/ai/events/groups/sth-xindi-mechanic.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_xindi_mechanic&selectedEvent=STH_xindi_mechanic.20](https://www.stnewhorizons.org/events.html?namespace=STH_xindi_mechanic&selectedEvent=STH_xindi_mechanic.20)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_xindi_mechanic` (faction: xindi, category: misc, 14 events)
- **Title:** A gift from the future (text key `STH_xindi_mechanic.20.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_xindiProbe1` ([image](https://www.stnewhorizons.org/pictures/xindiProbe1.webp))
- **Source file:** `STH_xindi_mechanic.txt`

## Description

The mysterious spheres that once filled and contorted the Delphic Expanse and almost brought us our second extinction event, have left us with knowledge of a weapon of mass destruction. This knowledge has been spread out across the Council species.

We will need to bring the Xindi species back together to each provide a component to make up this weapon and secure the future of the Xindi races.

## Trigger Conditions

The event can only fire if:

- Country flag *"xindi_council"* is set
- Has adopted tradition **The Council Traditions**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"completed_xindi_weapon_start"*

## Options (1)

1. Assemble the Council.

## Option 1 of 1: Assemble the Council.

Button text key: `STH_xindi_mechanic.20.a`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_tradition_picked`

## Flags set by this event

`completed_xindi_weapon_start`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
