# Romulan Sun Supernova

- **Type:** Event
- **ID:** `STH_admonition.118`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.118](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.118)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** Romulan Sun Supernova (text key `STH_admonition.118.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_androids` ([image](https://www.stnewhorizons.org/pictures/androids.webp))
- **Source file:** `STH_admonition_events.txt`

## Description

\[admonition_scientist.GetName\] has assembled their workforce of androids and is ready to deploy them to the taskforce, the Androids will work alongside the rest of the workers in a historical undertaking.

## Trigger Conditions

The event can only fire if:

- Country flag *"romulan_nova_rescue_country"* is set

## Options (2)

1. Set the androids to work.
2. Understood.

## Option 1 of 2: Set the androids to work.

Button text key: `STH_admonition.118.a`

### Shows if

The option is only shown if:

- Is player-controlled

### Effects

- **Enable special project:**
  - Name: Use Synthetics Work force to boost production
  - Location: Event Target:Romulan Nova Rescue Planet
- ***Behind the scenes:***
  - Trigger event [STH_admonition.115](https://www.stnewhorizons.org/ai/events/STH_admonition.115.md) after 300 days

### Triggers events

- [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.115.md) (`STH_admonition.115`)

## Option 2 of 2: Understood.

Button text key: `sth_understood`

### Shows if

The option is only shown if:

- Is AI-controlled

### Effects

- Trigger event [STH_admonition.115](https://www.stnewhorizons.org/ai/events/STH_admonition.115.md) after 35 days

### Triggers events

- [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.115.md) (`STH_admonition.115`)

## Triggered By (1)

Events that fire this event:

- [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.117.md) (`STH_admonition.117`) - via option 1 "Opt for Synthetic expert.", option 2 "Stand by our own experts.", option 3 "Use a nominated leader."

## Triggers (1)

Events this event fires:

- [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.115.md) (`STH_admonition.115`) - from option 1, option 2

## Event Chain

Part of a chain of 27 events linked by triggering. Chain start: [The Romulan Empire requires aid](https://www.stnewhorizons.org/ai/events/STH_admonition.107.md) (`STH_admonition.107`); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Romulan Empire requires aid](https://www.stnewhorizons.org/ai/events/STH_admonition.107.md) (`STH_admonition.107`)
- depth 1: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.108.md) (`STH_admonition.108`)
- depth 2: [`STH_admonition.112`](https://www.stnewhorizons.org/ai/events/STH_admonition.112.md)
- depth 3: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.113.md) (`STH_admonition.113`)
- depth 4: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.114.md) (`STH_admonition.114`)
- depth 5: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.117.md) (`STH_admonition.117`)
- depth 6: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.118.md) (`STH_admonition.118`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
