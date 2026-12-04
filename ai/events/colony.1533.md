# Mharin Kharin: A New Beginning

- **Type:** Event
- **ID:** `colony.1533`
- **Listed in:** [Events > colony](https://www.stnewhorizons.org/ai/events/groups/colony.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=colony&selectedEvent=colony.1533](https://www.stnewhorizons.org/events.html?namespace=colony&selectedEvent=colony.1533)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `colony` (faction: generic, category: colony, 16 events)
- **Title:** Mharin Kharin: A New Beginning (text key `colony.1533.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from`
- **Picture:** `GFX_evt_landing_ship` ([image](https://www.stnewhorizons.org/pictures/landing_ship.webp))
- **Source file:** `colony_events_2.txt`

## Description

A planetary surveillance team reports that the toxic miasma that enveloped a planet two years ago and led to the destruction of our colony has lifted. The planet is different now, changed into a desert world after the violent blooming of Mharin Kharin and the atmosphere becoming saturated with pollen.

It will take more than these two years for the \[Root.Owner.GetName\] to forget the tragic fate of those who lived there, but the planet itself is no longer actively hostile to sapient life.

## Trigger Conditions

The event can only fire if:

- Global flag *"pheromonefrenzy_global"* is set
- **The source:**
  - Planet class is **Class N (Hot Reducing)**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Remove planet flag *"pheromonefrenzy_reviving"*
  - Remove planet flag *"colony_event"*
  - Remove planet flag *"pheromone_planet"*
  - Change Pc: Class M-H (Torrid)
- Set global flag *"pheromonefrenzy_done_global"*

## Options (1)

1. I see...

## Option 1 of 1: I see...

Button text key: `colony.1533.a`

**Tooltip:** *Your former colony has changed into a desert planet, and can be colonized with the right technology.* (key `pheromonefrenzy.revived.tooltip`)

## Flags set by this event

`pheromonefrenzy_done_global`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
