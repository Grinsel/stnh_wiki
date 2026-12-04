# Children of Revenge

- **Type:** Event
- **ID:** `STH_admonition.149`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.149](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.149)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** Children of Revenge (text key `STH_admonition.149.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_romulanCommittee` ([image](https://www.stnewhorizons.org/pictures/romulanCommittee.webp))
- **Source file:** `STH_admonition_events.txt`

## Description

The Romulan Empire has been abandoned and betrayed, but they will regret turning their backs on us and ignoring our cries for help. Our Tal Shiar operatives have revealed a secret plan to target a core world within \[romulan_nova_rescue_country.GetName\] using an embedded agent to plant a code into their robotic workforce which will cause them to turn on their former masters, we have been promised the destruction will be spectacular and our involvement will remain a mystery to them.

## Trigger Conditions

The event can only fire if:

- Country flag *"romulan_star_empire"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"romulan_nova_abandoned"*

## Options (1)

1. Interesting.

## Option 1 of 1: Interesting.

Button text key: `STH_admonition.149.a`

### Effects

- **Random Situation:**
  - **Where:**
    - Is Situation Type: Romulan Supernova
  - Trigger event [STH_admonition.122](https://www.stnewhorizons.org/ai/events/STH_admonition.122.md) after 5 days (random delay up to 2 days)

## Triggered By (1)

Events that fire this event:

- [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.148.md) (`STH_admonition.148`) - via option 1 "So be it."

## Event Chain

Part of a chain of 27 events linked by triggering. Chain start: [The Romulan Empire requires aid](https://www.stnewhorizons.org/ai/events/STH_admonition.107.md) (`STH_admonition.107`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Romulan Empire requires aid](https://www.stnewhorizons.org/ai/events/STH_admonition.107.md) (`STH_admonition.107`)
- depth 1: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.109.md) (`STH_admonition.109`)
- depth 2: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.148.md) (`STH_admonition.148`)
- depth 3: [Children of Revenge](https://www.stnewhorizons.org/ai/events/STH_admonition.149.md) (`STH_admonition.149`) <- **this event**

## Flags set by this event

`romulan_nova_abandoned`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
