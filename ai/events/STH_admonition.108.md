# Romulan Sun Supernova

- **Type:** Event
- **ID:** `STH_admonition.108`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.108](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.108)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** Romulan Sun Supernova (text key `STH_admonition.108.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_federationCouncil` ([image](https://www.stnewhorizons.org/pictures/federationCouncil.webp))
- **Source file:** `STH_admonition_events.txt`

## Description

We have agreed to provide aid to the Romulan Star Empire, the admiralty has agreed to review which of our core planets should be used as a staging ground for a fleet of rescue vessels to be raised and dispatched to Romulus to render aid and rescue as many citizens of their empire as possible. This will be a huge undertaking costing resources and funds, many of our own people do not support the proposal, but we have deemed it the right thing to do. The newly created task force will notify us when the next action is ready.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"romulan_star_empire"* is set
- Country flag *"romulan_nova_rescue_country"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"romulan_nova_to_the_rescue"*

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- Trigger event [STH_admonition.112](https://www.stnewhorizons.org/ai/events/STH_admonition.112.md) after 30 days (random delay up to 5 days)
- Apply opinion modifier *"opinion_apocalypse_saviors"* towards Target "romulan star empire"
- **Add Trust:**
  - `amount = 50`
  - Who: Event Target:Romulan Star Empire
- **Pick a random country:**
  - **Where:**
    - Country flag *"romulan_star_empire"* is set
  - Trigger event [STH_admonition.110](https://www.stnewhorizons.org/ai/events/STH_admonition.110.md) after 2 days
  - **Add Trust:**
    - `amount = 50`
    - Who: Event Target:Romulan Nova Rescue Country

### Triggers events

- [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.110.md) (`STH_admonition.110`)
- [`STH_admonition.112`](https://www.stnewhorizons.org/ai/events/STH_admonition.112.md)

## Triggered By (1)

Events that fire this event:

- [The Romulan Empire requires aid](https://www.stnewhorizons.org/ai/events/STH_admonition.107.md) (`STH_admonition.107`) - via option 3 "We will aid you in your time of need."

## Triggers (2)

Events this event fires:

- [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.110.md) (`STH_admonition.110`) - from option 1
- [`STH_admonition.112`](https://www.stnewhorizons.org/ai/events/STH_admonition.112.md) - from option 1

## Event Chain

Part of a chain of 27 events linked by triggering. Chain start: [The Romulan Empire requires aid](https://www.stnewhorizons.org/ai/events/STH_admonition.107.md) (`STH_admonition.107`); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Romulan Empire requires aid](https://www.stnewhorizons.org/ai/events/STH_admonition.107.md) (`STH_admonition.107`)
- depth 1: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.108.md) (`STH_admonition.108`) <- **this event**

## Flags set by this event

`romulan_nova_to_the_rescue`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
