# The Romulan System Destroyed

- **Type:** Event
- **ID:** `STH_admonition.139`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.139](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.139)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** The Romulan System Destroyed (text key `STH_admonition.139.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_romulan_sun` ([image](https://www.stnewhorizons.org/pictures/romulan_sun.webp))
- **Source file:** `STH_admonition_events.txt`

## Description

The unthinkable has happened, the planet's Romulus, Remus and their parent stars destroyed in a Supernova of unexplained origins. But the Empire must prevail, find a new capital and begin the process of rebuilding and restoring all that has been lost. Other empires will look to capitalise and many displaced Romulus will look for new homes with other powers. Evacuating the ruling elite and the senate will allow us to begin the process of restoring the Romulan Empire to its former glory.

## Trigger Conditions

The event can only fire if:

- Country flag *"romulan_star_empire"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"admonition_children_of_mars_failed"*

## Options (1)

1. We will rebuild.

## Option 1 of 1: We will rebuild.

Button text key: `STH_admonition.139.a`

### Effects

- Trigger event [STH_admonition.142](https://www.stnewhorizons.org/ai/events/STH_admonition.142.md) after 7 days
- ***Behind the scenes:***
  - **For every country:**
    - **Where:**
      - Has communications with Target "romulan star empire"
      - **Not:** Is the same as Target "romulan star empire"
    - Trigger event [STH_admonition.140](https://www.stnewhorizons.org/ai/events/STH_admonition.140.md)

### Triggers events

- [The Romulan System Destroyed](https://www.stnewhorizons.org/ai/events/STH_admonition.140.md) (`STH_admonition.140`)
- [The Romulan Free State](https://www.stnewhorizons.org/ai/events/STH_admonition.142.md) (`STH_admonition.142`)

## Triggered By (1)

Events that fire this event:

- [Romulan star goes Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.138.md) (`STH_admonition.138`) - via option 1 "The end of Romulus."

## Triggers (2)

Events this event fires:

- [The Romulan System Destroyed](https://www.stnewhorizons.org/ai/events/STH_admonition.140.md) (`STH_admonition.140`) - from option 1
- [The Romulan Free State](https://www.stnewhorizons.org/ai/events/STH_admonition.142.md) (`STH_admonition.142`) - from option 1

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [Solar flare causes system wide damage](https://www.stnewhorizons.org/ai/events/STH_admonition.103.md) (`STH_admonition.103`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Solar flare causes system wide damage](https://www.stnewhorizons.org/ai/events/STH_admonition.103.md) (`STH_admonition.103`)
- depth 1: [Romulan star goes Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.136.md) (`STH_admonition.136`)
- depth 2: [Romulan star goes Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.137.md) (`STH_admonition.137`)
- depth 3: [Romulan star goes Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.138.md) (`STH_admonition.138`)
- depth 4: [The Romulan System Destroyed](https://www.stnewhorizons.org/ai/events/STH_admonition.139.md) (`STH_admonition.139`) <- **this event**

## Flags set by this event

`admonition_children_of_mars_failed`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
