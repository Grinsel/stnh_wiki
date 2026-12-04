# A Message from the Vedek Assembly

- **Type:** Event
- **ID:** `STH_bajoran_mechanics.91`
- **Listed in:** [Events > STH_bajoran_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-bajoran-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_mechanics&selectedEvent=STH_bajoran_mechanics.91](https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_mechanics&selectedEvent=STH_bajoran_mechanics.91)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_bajoran_mechanics` (faction: bajoran, category: misc, 36 events)
- **Title:** A Message from the Vedek Assembly (text key `STH_bajoran_mechanics.91.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_vedekAssembly` ([image](https://www.stnewhorizons.org/pictures/vedekAssembly.webp))
- **Source file:** `STH_bajoran_mechanics_events.txt`

## Description

A subspace transmission from the Basilica reports that the Assembly has concluded its deliberations. In keeping with our pledge, the Bajoran faith remains free to guide its own people.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"bajoran_republic"* is set
- Country flag *"sth_bajoran_faith_respected"* is set
- **Not:** Country flag *"sth_bajoran_faith_observance"* is set
- **Any one of:**
  - **For any owned planet where:**
    - Has Carrier Flag: Planet Bajor
  - **For any subject where:**
    - Country flag *"bajoran_republic"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"sth_bajoran_faith_observance"* (720 days)

## Options (1)

1. May the Prophets guide them.

## Option 1 of 1: May the Prophets guide them.

Button text key: `STH_bajoran_mechanics.91.a`

## Flags set by this event

`sth_bajoran_faith_observance`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
