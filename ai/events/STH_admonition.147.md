# Romulan Star in trouble

- **Type:** Event
- **ID:** `STH_admonition.147`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.147](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.147)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** Romulan Star in trouble (text key `STH_admonition.147.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_romulan_sun` ([image](https://www.stnewhorizons.org/pictures/romulan_sun.webp))
- **Source file:** `STH_admonition_events.txt`

## Description

Our scientists have uncovered some interesting news about the Romulan primary star, it appears that the once stable primary star has become unstable, our experts believe it is only a matter of time before the star goes Supernova. We can only wait for the proud Romulans to declare a state of emergency and reach out for help.

## Trigger Conditions

The event can only fire if:

- Country flag *"romulan_star_empire"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"admonition_children_of_mars_complete"*

## Options (1)

1. Interesting.

## Option 1 of 1: Interesting.

Button text key: `STH_admonition.147.a`

## Triggered By (1)

Events that fire this event:

- [The Sun is in great danger](https://www.stnewhorizons.org/ai/events/STH_admonition.104.md) (`STH_admonition.104`) - via option 1 "Convene the disaster committee."

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [The Sun is in great danger](https://www.stnewhorizons.org/ai/events/STH_admonition.104.md) (`STH_admonition.104`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Sun is in great danger](https://www.stnewhorizons.org/ai/events/STH_admonition.104.md) (`STH_admonition.104`)
- depth 1: [Romulan Star in trouble](https://www.stnewhorizons.org/ai/events/STH_admonition.147.md) (`STH_admonition.147`) <- **this event**

## Flags set by this event

`admonition_children_of_mars_complete`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
