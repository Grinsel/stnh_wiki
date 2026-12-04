# Tutorial: Storm Manipulation

- **Type:** Event
- **ID:** `cstorms_tutorial.1`
- **Listed in:** [Events > cstorms_tutorial](https://www.stnewhorizons.org/ai/events/groups/cstorms-tutorial.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=cstorms_tutorial&selectedEvent=cstorms_tutorial.1](https://www.stnewhorizons.org/events.html?namespace=cstorms_tutorial&selectedEvent=cstorms_tutorial.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `cstorms_tutorial` (faction: generic, category: tutorial, 1 events)
- **Title:** Tutorial: Storm Manipulation (text key `cstorms_tutorial.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `cosmic_storms_tutorial_events.txt`

## Description

We can manipulate the path of a Cosmic Storm for our own benefit. Either to deflect them away from our systems, or attract them to utilize their positive effects.

## Trigger Conditions

The event can only fire if:

- Has Cosmic Storms Dlc: **yes**
- +2 Is Tutorial Level
- **Not:** Country flag *"storm_tech_influence_tutorial"* is set
- Has researched **Galactic Weather Control**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"storm_tech_influence_tutorial"*

## Options (1)

1. Understood

## Option 1 of 1: Understood

Button text key: `cstorms_tutorial.a`

## Flags set by this event

`storm_tech_influence_tutorial`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
