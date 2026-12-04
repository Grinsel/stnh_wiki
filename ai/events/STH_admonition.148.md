# Romulan Sun Supernova

- **Type:** Event
- **ID:** `STH_admonition.148`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.148](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.148)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** Romulan Sun Supernova (text key `STH_admonition.148.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_romulanCommittee` ([image](https://www.stnewhorizons.org/pictures/romulanCommittee.webp))
- **Source file:** `STH_admonition_events.txt`

## Description

The \[romulan_nova_rescue_country.GetName\] have rejected our offer of help, failing us in our hour of need. We must concentrate our efforts on rescuing those in power and who can help rebuild a stronger empire, those who cannot must be sacrificed for the greater good of our species and the continuation of the Empire, but we will not forget or forgive this betrayal.

## Trigger Conditions

The event can only fire if:

- Country flag *"romulan_star_empire"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"romulan_nova_abandoned"*

## Options (1)

1. So be it.

## Option 1 of 1: So be it.

Button text key: `STH_admonition.148.a`

### Effects

- Trigger event [STH_admonition.149](https://www.stnewhorizons.org/ai/events/STH_admonition.149.md) after 5 days (random delay up to 2 days)

### Triggers events

- [Children of Revenge](https://www.stnewhorizons.org/ai/events/STH_admonition.149.md) (`STH_admonition.149`)

## Triggered By (1)

Events that fire this event:

- [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.109.md) (`STH_admonition.109`) - via option 1 "Understood."

## Triggers (1)

Events this event fires:

- [Children of Revenge](https://www.stnewhorizons.org/ai/events/STH_admonition.149.md) (`STH_admonition.149`) - from option 1

## Event Chain

Part of a chain of 27 events linked by triggering. Chain start: [The Romulan Empire requires aid](https://www.stnewhorizons.org/ai/events/STH_admonition.107.md) (`STH_admonition.107`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Romulan Empire requires aid](https://www.stnewhorizons.org/ai/events/STH_admonition.107.md) (`STH_admonition.107`)
- depth 1: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.109.md) (`STH_admonition.109`)
- depth 2: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.148.md) (`STH_admonition.148`) <- **this event**

## Flags set by this event

`romulan_nova_abandoned`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
