# The force of the Primates

- **Type:** Event
- **ID:** `STH_xindi_mechanic.22`
- **Listed in:** [Events > STH_xindi_mechanic](https://www.stnewhorizons.org/ai/events/groups/sth-xindi-mechanic.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_xindi_mechanic&selectedEvent=STH_xindi_mechanic.22](https://www.stnewhorizons.org/events.html?namespace=STH_xindi_mechanic&selectedEvent=STH_xindi_mechanic.22)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_xindi_mechanic` (faction: xindi, category: misc, 14 events)
- **Title:** The force of the Primates (text key `STH_xindi_mechanic.22.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_xindiProbe1` ([image](https://www.stnewhorizons.org/pictures/xindiProbe1.webp))
- **Source file:** `STH_xindi_mechanic.txt`

## Description

Despite not being the strongest or biggest of the Xindi species, the Primates have always had a certain knack for destruction and so it seems only fitting that the master firing weapon would be produced at the hands of a Primate. The device is capable of firing an overloaded charge of Kemocite causing a planet core to destabalised and explode, reducing a planet to a broken shell. A weapon that could end a war before it even begins.

## Trigger Conditions

The event can only fire if:

- Country flag *"xindi_council"* is set
- Has adopted tradition **The Force of the Primates**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"completed_xindi_weapon_planet_killer"*

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_xindi_mechanic.22.a`

### Effects

- **Give Technology:**
  - Tech: Xindi Kemocite Overload Beam

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_tradition_picked`

## Flags set by this event

`completed_xindi_weapon_planet_killer`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
