# Rejection

- **Type:** Event
- **ID:** `STH_MirrorUniverse_event.508`
- **Listed in:** [Events > STH_MirrorUniverse_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.508](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.508)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_MirrorUniverse_event` (faction: mirror, category: misc, 98 events)
- **Title:** Rejection (text key `STH_MirrorUniverse_event.508.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_alliance_logo` ([image](https://www.stnewhorizons.org/pictures/alliance_logo.webp))
- **Source file:** `STH_MirrorUniverse_events.txt`

## Description

After our generous proposals were made to combine our forces, the Klingon Empire has rejected our offer of friendship. It is therefore highly probable that they are planning to invade us instead of the Terrans...

War has been declared against the Klingons. We will crush them, and then the Terrans!

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Add Casus Belli:**
  - Type: Cb Subjugation
  - Who: Event Target:Klingon Empire
  - `days = 10000`
- **Declare War:**
  - **Target:** event_target:klingon_empire
  - Name: Klingon-Cardassian War
  - Attacker War Goal: Wg Subjugation

## Options (1)

1. Long live the Union!

## Option 1 of 1: Long live the Union!

Button text key: `STH_MirrorUniverse_event.508.a`

## Triggered By (1)

Events that fire this event:

- [Alliance Proposal](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.503.md) (`STH_MirrorUniverse_event.503`) - via option 2 "We do not need help from others..."

## Event Chain

Part of a chain of 14 events linked by triggering. Chain start: [Alliance Proposal](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.501.md) (`STH_MirrorUniverse_event.501`); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Alliance Proposal](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.501.md) (`STH_MirrorUniverse_event.501`)
- depth 1: [Alliance Proposal](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.504.md) (`STH_MirrorUniverse_event.504`)
- depth 2: [Alliance Proposal](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.505.md) (`STH_MirrorUniverse_event.505`)
- depth 3: [Formation of the Alliance](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.509.md) (`STH_MirrorUniverse_event.509`)
- depth 4: [Formation of the Alliance](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.506.md) (`STH_MirrorUniverse_event.506`)
- depth 5: [Alliance Proposal](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.503.md) (`STH_MirrorUniverse_event.503`)
- depth 6: [Rejection](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.508.md) (`STH_MirrorUniverse_event.508`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
