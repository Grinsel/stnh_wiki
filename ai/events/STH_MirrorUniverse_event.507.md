# Rejection

- **Type:** Event
- **ID:** `STH_MirrorUniverse_event.507`
- **Listed in:** [Events > STH_MirrorUniverse_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.507](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.507)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_MirrorUniverse_event` (faction: mirror, category: misc, 98 events)
- **Title:** Rejection (text key `STH_MirrorUniverse_event.507.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_alliance_logo` ([image](https://www.stnewhorizons.org/pictures/alliance_logo.webp))
- **Source file:** `STH_MirrorUniverse_events.txt`

## Description

After our generous proposals were made to combine our forces, the Cardassian Union has rejected our offer of friendship. We cannot allow ourselves to be dishonoured by these petaQ!

War has been declared against the Cardassians. We will crush them, and then the Terrans!

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Add Casus Belli:**
  - Type: Cb Subjugation
  - Who: Event Target:Cardassian Union
  - `days = 10000`
- **Declare War:**
  - **Target:** event_target:cardassian_union
  - Name: Klingon-Cardassian War
  - Attacker War Goal: Wg Subjugation

## Options (1)

1. Today is a good day to die!

## Option 1 of 1: Today is a good day to die!

Button text key: `STH_MirrorUniverse_event.507.a`

## Triggered By (1)

Events that fire this event:

- [Alliance Proposal](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.504.md) (`STH_MirrorUniverse_event.504`) - via option 2 "We do not need help from others..."

## Event Chain

Part of a chain of 14 events linked by triggering. Chain start: [Alliance Proposal](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.501.md) (`STH_MirrorUniverse_event.501`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Alliance Proposal](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.501.md) (`STH_MirrorUniverse_event.501`)
- depth 1: [Alliance Proposal](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.504.md) (`STH_MirrorUniverse_event.504`)
- depth 2: [Rejection](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.507.md) (`STH_MirrorUniverse_event.507`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
