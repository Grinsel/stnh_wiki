# STH_admonition.112

- **Type:** Event
- **ID:** `STH_admonition.112`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.112](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.112)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_admonition_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"romulan_nova_rescue_country"* is set
  - **Random Galaxy Planet:**
    - **Where:**
      - Is Inside Border: Event Target:Romulan Nova Rescue Country
      - Is not the capital
      - **Any one of:**
        - Has Carrier Flag: Sol Mars
        - Has Carrier Flag: Boreth Planet
        - Has Carrier Flag: Gorath Planet
        - Has Carrier Flag: Planet Hutet
        - Has Carrier Flag: Planet Cardassia
        - Has Carrier Flag: Planet Tholia Prime
    - Set Carrier Flag: Romulan Nova Rescue Planet
    - Remember this globally as target *"romulan_nova_rescue_planet"*
    - *Log: "Children of Mars - \[THIS.GetName\]"*
- Trigger event [STH_admonition.113](https://www.stnewhorizons.org/ai/events/STH_admonition.113.md) after 2 days

## Triggered By (2)

Events that fire this event:

- [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.108.md) (`STH_admonition.108`) - via option 1 "Understood."
- [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.111.md) (`STH_admonition.111`) - via option 1 "Prepare to evacuate the leadership.", option 2 "Prepare to evacuate the leadership."

## Triggers (1)

Events this event fires:

- [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.113.md) (`STH_admonition.113`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 27 events linked by triggering. Chain start: [The Romulan Empire requires aid](https://www.stnewhorizons.org/ai/events/STH_admonition.107.md) (`STH_admonition.107`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Romulan Empire requires aid](https://www.stnewhorizons.org/ai/events/STH_admonition.107.md) (`STH_admonition.107`)
- depth 1: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.108.md) (`STH_admonition.108`)
- depth 2: [`STH_admonition.112`](https://www.stnewhorizons.org/ai/events/STH_admonition.112.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
