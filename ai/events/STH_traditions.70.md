# Time for the Next Great Experiment

- **Type:** Event
- **ID:** `STH_traditions.70`
- **Listed in:** [Events > STH_traditions](https://www.stnewhorizons.org/ai/events/groups/sth-traditions.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_traditions&selectedEvent=STH_traditions.70](https://www.stnewhorizons.org/events.html?namespace=STH_traditions&selectedEvent=STH_traditions.70)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_traditions` (faction: generic, category: misc, 22 events)
- **Title:** Time for the Next Great Experiment (text key `STH_traditions.70.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_obena_class` ([image](https://www.stnewhorizons.org/pictures/obena.webp))
- **Source file:** `STH_tradition_events.txt`

## Description

The great workhorse of our fleet the Excelsior is starting to show its age, it has served the fleet well for many years. Now the Starfleet Corp of Engineers has come to us with a proposal, the Excelsior II-Class and Obena-Class two major transformations of the Excelsior bringing the class into the modern era.

Commissioning the research will allow us to build this new class of ship ready to take on the work of its venerable predecessor. Buildable as either the Excelsior II or the Obena.

## Trigger Conditions

The event can only fire if:

- **None of these:**
  - Country flag *"obena_class_unlocked"* is set
  - Has researched **Next Generation Excelsior Project**
- Country flag *"united_federation_of_planets"* is set OR Is an Earth story empire OR Is Any Starfleet Empire:
- **All of:**
  - Has Active Tradition: Bureau of Security OR Has adopted tradition **Bureau of Security**
  - Has researched **Streamlined Hull Design**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"obena_class_unlocked"*

## Options (1)

1. Research the Excelsior II and Obena.

## Option 1 of 1: Research the Excelsior II and Obena.

Button text key: `STH_traditions.70.a`

### Effects

- Add Research Option: Next Generation Excelsior Project

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_tradition_picked`

## Flags set by this event

`obena_class_unlocked`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
