# The Sun is in great danger

- **Type:** Event
- **ID:** `STH_admonition.104`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.104](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.104)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** The Sun is in great danger (text key `STH_admonition.104.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_romulanCapital` ([image](https://www.stnewhorizons.org/pictures/romulanCapital.webp))
- **Source file:** `STH_admonition_events.txt`

## Description

The results of the investigation have been checked and cross verified by scientists at the Romulan Ministry of Science and the Romulan Astrophysical Academy and both institutes have concluded the same thing, for reasons that neither can explain the primary star of the Romulan homeworld is quickly heading towards a Supernova. The event cannot be explained as the star should have most of its lifetime ahead of it. However there is no time to dwell on why... an explosion of this magnitude would destroy the system and potentially cripple the empire.

We must convene the highest ranking individuals within the Star Empire immediately.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"romulan_star_nova_in_progress"*

## Options (1)

1. Convene the disaster committee.

## Option 1 of 1: Convene the disaster committee.

Button text key: `STH_admonition.104.a`

### Effects

- **The owner:**
  - ***Behind the scenes:***
    - Remove modifier **"Concerning Events"**
    - **For every country:**
      - **Where:**
        - Is a normal country
        - Has communications with Target "romulan star empire"
        - **Not:** Is the same as Target "romulan star empire"
      - Trigger event [STH_admonition.147](https://www.stnewhorizons.org/ai/events/STH_admonition.147.md)
  - Apply modifier **"Pending Apocalypse"**

### Triggers events

- [Romulan Star in trouble](https://www.stnewhorizons.org/ai/events/STH_admonition.147.md) (`STH_admonition.147`)

## Triggers (1)

Events this event fires:

- [Romulan Star in trouble](https://www.stnewhorizons.org/ai/events/STH_admonition.147.md) (`STH_admonition.147`) - from option 1

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [The Sun is in great danger](https://www.stnewhorizons.org/ai/events/STH_admonition.104.md) (`STH_admonition.104`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Sun is in great danger](https://www.stnewhorizons.org/ai/events/STH_admonition.104.md) (`STH_admonition.104`) <- **this event**
- depth 1: [Romulan Star in trouble](https://www.stnewhorizons.org/ai/events/STH_admonition.147.md) (`STH_admonition.147`)

## Flags set by this event

`romulan_star_nova_in_progress`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
