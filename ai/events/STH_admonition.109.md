# Romulan Sun Supernova

- **Type:** Event
- **ID:** `STH_admonition.109`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.109](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.109)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** Romulan Sun Supernova (text key `STH_admonition.109.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_federationCouncil` ([image](https://www.stnewhorizons.org/pictures/federationCouncil.webp))
- **Source file:** `STH_admonition_events.txt`

## Description

We have rejected the Romulans plea for help, leaving them to face the upcoming apocalypse by themselves. The news comes as a relief to many who believe in the '\[Root.GetSpeciesName\] First' movement and do not believe now is the time to over extend our resources in the face of an uncertain future.

It is however worth remembering that the Romulan people have always had long memories and should they recover from the fate that awaits them, our lack of action will be the first thing they remember.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"romulan_star_empire"* is set
- Country flag *"romulan_nova_rescue_country"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"romulan_nova_abandoned"*

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- **Target "romulan star empire":**
  - Trigger event [STH_admonition.148](https://www.stnewhorizons.org/ai/events/STH_admonition.148.md) after 2 days

### Triggers events

- [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.148.md) (`STH_admonition.148`)

## Triggered By (1)

Events that fire this event:

- [The Romulan Empire requires aid](https://www.stnewhorizons.org/ai/events/STH_admonition.107.md) (`STH_admonition.107`) - via option 4 "We cannot help you Romulan.", option 5 "Haha! You deserve this fate Romulan scum."

## Triggers (1)

Events this event fires:

- [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.148.md) (`STH_admonition.148`) - from option 1

## Event Chain

Part of a chain of 27 events linked by triggering. Chain start: [The Romulan Empire requires aid](https://www.stnewhorizons.org/ai/events/STH_admonition.107.md) (`STH_admonition.107`); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Romulan Empire requires aid](https://www.stnewhorizons.org/ai/events/STH_admonition.107.md) (`STH_admonition.107`)
- depth 1: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.109.md) (`STH_admonition.109`) <- **this event**

## Flags set by this event

`romulan_nova_abandoned`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
