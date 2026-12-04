# Romulan Leader assassinated

- **Type:** Event
- **ID:** `STH_admonition.123`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.123](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.123)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** Romulan Leader assassinated (text key `STH_admonition.123.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_leaderDeath` ([image](https://www.stnewhorizons.org/pictures/leaderDeath.webp))
- **Source file:** `STH_admonition_events.txt`

## Description

It appears it was unwise to reject the Zhat Vash's request especially when the fate of the Romulan Star Empire is on the line, in a clear message to the senate former ruler \[romulan_ruler_1.GetName\] was assassinated, but not before 'approving' the Zhat Vash's plans, it is likely the next ruler will be more open to ideas presented by this shadowy organisation.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"romulan_nova_romulan_resisted"*
- **Pick a random owned leader:**
  - **Where:**
    - Is the ruler
  - Remember this as target *"romulan_ruler_1"*

## Options (1)

1. A clear message from the Zhat Vash.

## Option 1 of 1: A clear message from the Zhat Vash.

Button text key: `STH_admonition.123.a`

### Effects

- **Random Situation:**
  - **Where:**
    - Is Situation Type: Romulan Supernova
  - Set Situation Locked: **no**
- ***Behind the scenes:***
  - **Kill leader:**
    - Ruler: **yes**
    - Show Notification: **yes**
    - Heir: **no**

## Triggered By (1)

Events that fire this event:

- [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.122.md) (`STH_admonition.122`) - via option 4 "Reject the plan."

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [Solar flare causes system wide damage](https://www.stnewhorizons.org/ai/events/STH_admonition.103.md) (`STH_admonition.103`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Solar flare causes system wide damage](https://www.stnewhorizons.org/ai/events/STH_admonition.103.md) (`STH_admonition.103`)
- depth 1: [Romulan star goes Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.136.md) (`STH_admonition.136`)
- depth 2: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.122.md) (`STH_admonition.122`)
- depth 3: [Romulan Leader assassinated](https://www.stnewhorizons.org/ai/events/STH_admonition.123.md) (`STH_admonition.123`) <- **this event**

## Flags set by this event

`romulan_nova_romulan_resisted`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
