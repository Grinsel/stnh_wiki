# STH_admonition.121

- **Type:** Event
- **ID:** `STH_admonition.121`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.121](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.121)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_admonition_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - +500 Add Experience
  - Set leader flag *"romulan_nova_rescue_leader"*
  - Remember this as target *"romulan_nova_rescue_leader"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"romulan_star_empire"* is set
  - **Random Situation:**
    - **Where:**
      - Is Situation Type: Romulan Supernova
    - Set Situation Locked: **no**

## Triggered By (1)

Events that fire this event:

- [Fleet ready for inspection](https://www.stnewhorizons.org/ai/events/STH_admonition.120.md) (`STH_admonition.120`) - via option 2 "Prepare the fleet for inspection."

## Event Chain

Part of a chain of 27 events linked by triggering. Chain start: [The Romulan Empire requires aid](https://www.stnewhorizons.org/ai/events/STH_admonition.107.md) (`STH_admonition.107`); this event is at depth 11.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Romulan Empire requires aid](https://www.stnewhorizons.org/ai/events/STH_admonition.107.md) (`STH_admonition.107`)
- depth 1: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.108.md) (`STH_admonition.108`)
- depth 2: [`STH_admonition.112`](https://www.stnewhorizons.org/ai/events/STH_admonition.112.md)
- depth 3: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.113.md) (`STH_admonition.113`)
- depth 4: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.114.md) (`STH_admonition.114`)
- depth 5: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.117.md) (`STH_admonition.117`)
- depth 6: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.118.md) (`STH_admonition.118`)
- depth 7: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.115.md) (`STH_admonition.115`)
- depth 8: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.116.md) (`STH_admonition.116`)
- depth 9: [`STH_admonition.119`](https://www.stnewhorizons.org/ai/events/STH_admonition.119.md)
- depth 10: [Fleet ready for inspection](https://www.stnewhorizons.org/ai/events/STH_admonition.120.md) (`STH_admonition.120`)
- depth 11: [`STH_admonition.121`](https://www.stnewhorizons.org/ai/events/STH_admonition.121.md) <- **this event**

## Flags set by this event

`romulan_nova_rescue_leader`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
