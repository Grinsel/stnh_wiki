# The God of Fear

- **Type:** Event
- **ID:** `STH_traditions.72`
- **Listed in:** [Events > STH_traditions](https://www.stnewhorizons.org/ai/events/groups/sth-traditions.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_traditions&selectedEvent=STH_traditions.72](https://www.stnewhorizons.org/events.html?namespace=STH_traditions&selectedEvent=STH_traditions.72)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_traditions` (faction: generic, category: misc, 22 events)
- **Title:** The God of Fear (text key `STH_traditions.72.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_deimos_class` ([image](https://www.stnewhorizons.org/pictures/deimos_class.webp))
- **Source file:** `STH_tradition_events.txt`

## Description

The Deimos class was a 24th century Federation starship class, a Synth frigate and later pilot destroyer in Synth and Starfleet service in the 2380s and again from the 2410s decade. It was named for Deimos, the smaller moon of Mars, a planet in the Sol star system.

## Trigger Conditions

The event can only fire if:

- **None of these:**
  - Country flag *"deimos_class_unlocked"* is set
  - Has researched **Last Line of Defense**
- Country flag *"united_federation_of_planets"* is set OR Is an Earth story empire OR Is Any Starfleet Empire:
- **All of:**
  - Has Active Tradition: Work within the Shadows OR Has adopted tradition **Work within the Shadows**
  - Has researched **The Galaxy Project**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"deimos_class_unlocked"*

## Options (1)

1. Research the Deimos.

## Option 1 of 1: Research the Deimos.

Button text key: `STH_traditions.72.a`

### Effects

- Add Research Option: Last Line of Defense

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_tradition_picked`

## Flags set by this event

`deimos_class_unlocked`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
