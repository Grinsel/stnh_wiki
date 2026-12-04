# De Declaratem

- **Type:** Event
- **ID:** `STH_deDeclaratem_event.7`
- **Listed in:** [Events > STH_deDeclaratem_event](https://www.stnewhorizons.org/ai/events/groups/sth-dedeclaratem-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_deDeclaratem_event&selectedEvent=STH_deDeclaratem_event.7](https://www.stnewhorizons.org/events.html?namespace=STH_deDeclaratem_event&selectedEvent=STH_deDeclaratem_event.7)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_deDeclaratem_event` (faction: generic, category: anomaly, 15 events)
- **Title:** De Declaratem (text key `STH_deDeclaratem_event.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_deDeclaratem1` ([image](https://www.stnewhorizons.org/pictures/deDeclaratem1.webp))
- **Source file:** `STH_anomaly_deDeclaratem.txt`

## Description

The \[humanCountry.GetName\] has been informed of the retrieval of their vessel from \[deDeclaratemBlackHole.GetName\], and a mission to salvage the vessel is being assembled.

Relations between the \[humanCountry.GetName\] and the \[Root.Owner.GetName\] have benefited from the act.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Is an Earth story empire OR Species class is **Humanoid**
    - **Not:** Is the same as The root scope -> The owner
    - Has communications with The root scope -> The owner
  - Remember this as target *"humanCountry"*
- **The owner:**
  - Remember this as target *"deDeclaratemFinder"*
- **The star system:**
  - **Random System Ambient Object:**
    - **Where:**
      - Has Ambient Object Flag: Xcv247
    - Remember this as target *"xcv247"*

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_deDeclaratem_event.7.a`

### Effects

- **The owner:**
  - Large Plus Fixed Unity Reward: **yes**
  - **Target "humanCountry":**
    - Apply opinion modifier *"opinion_medium_boost"* towards The root scope -> The owner
  - ***Behind the scenes:***
    - **Target "humanCountry":**
      - Trigger event [STH_deDeclaratem_event.12](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.12.md) after 1 days

### Triggers events

- [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.12.md) (`STH_deDeclaratem_event.12`)

## Triggered By (1)

Events that fire this event:

- [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.1.md) (`STH_deDeclaratem_event.1`) - via option 3 "Alert the \[humanCountry.GetName\]."

## Triggers (1)

Events this event fires:

- [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.12.md) (`STH_deDeclaratem_event.12`) - from option 1

## Event Chain

Part of a chain of 12 events linked by triggering. Chain start: [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.1.md) (`STH_deDeclaratem_event.1`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.1.md) (`STH_deDeclaratem_event.1`)
- depth 1: [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.2.md) (`STH_deDeclaratem_event.2`)
- depth 1: [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.3.md) (`STH_deDeclaratem_event.3`)
- depth 1: [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.4.md) (`STH_deDeclaratem_event.4`)
- depth 1: [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.5.md) (`STH_deDeclaratem_event.5`)
- depth 1: [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.6.md) (`STH_deDeclaratem_event.6`)
- depth 1: [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.7.md) (`STH_deDeclaratem_event.7`) <- **this event**
- depth 1: [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.8.md) (`STH_deDeclaratem_event.8`)
- depth 2: [Research Opportunities](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.9.md) (`STH_deDeclaratem_event.9`)
- depth 2: [Captain \[UESPManhireCaptain.GetName\]'s Thanks](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.10.md) (`STH_deDeclaratem_event.10`)
- depth 2: [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.12.md) (`STH_deDeclaratem_event.12`)
- depth 2: [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.11.md) (`STH_deDeclaratem_event.11`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
