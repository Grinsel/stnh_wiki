# Cloaked Fleet Retreats

- **Type:** Event
- **ID:** `STH_redemption.69`
- **Listed in:** [Events > STH_redemption](https://www.stnewhorizons.org/ai/events/groups/sth-redemption.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.69](https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.69)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_redemption` (faction: klingon, category: misc, 74 events)
- **Title:** Cloaked Fleet Retreats (text key `STH_redemption.69.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_tachyon` ([image](https://www.stnewhorizons.org/pictures/tachyon.webp))
- **Source file:** `STH_redemption_events.txt`

## Description

There has been no answer to our attempts to hail the cloaked fleet and subsequent scans have failed to reveal any further sign of the cloaked ships. It appears they were in no mood for confrontation and have retreated.

## Options (1)

1. Notify the Klingons.

## Option 1 of 1: Notify the Klingons.

Button text key: `STH_redemption.69.a`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"romulan_star_empire"* is set
    - Is at war with Target "klingon empire"
  - **Random War:**
    - **Where:**
      - **Any War Participant:**
        - Country flag *"klingon_empire"* is set
      - **Any War Participant:**
        - Country flag *"romulan_star_empire"* is set
    - *Log: "\[This.GetName\] - Redemption Arc"*
    - End War Effect: **yes**

## Triggered By (1)

Events that fire this event:

- [Fleet Detected!](https://www.stnewhorizons.org/ai/events/STH_redemption.67.md) (`STH_redemption.67`) - via option 2 "Full Retreat."

## Event Chain

Part of a chain of 10 events linked by triggering. Chain start: [Cloak Ship Detected](https://www.stnewhorizons.org/ai/events/STH_redemption.64.md) (`STH_redemption.64`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Cloak Ship Detected](https://www.stnewhorizons.org/ai/events/STH_redemption.64.md) (`STH_redemption.64`)
- depth 1: [Fleet Detected!](https://www.stnewhorizons.org/ai/events/STH_redemption.67.md) (`STH_redemption.67`)
- depth 2: [... Tasha?](https://www.stnewhorizons.org/ai/events/STH_redemption.68.md) (`STH_redemption.68`)
- depth 2: [Cloaked Fleet Retreats](https://www.stnewhorizons.org/ai/events/STH_redemption.69.md) (`STH_redemption.69`) <- **this event**
- depth 3: [Starfleet Backs Down](https://www.stnewhorizons.org/ai/events/STH_redemption.71.md) (`STH_redemption.71`)
- depth 3: [Incoming Message](https://www.stnewhorizons.org/ai/events/STH_redemption.73.md) (`STH_redemption.73`)
- depth 4: [Starfleet Backs Down](https://www.stnewhorizons.org/ai/events/STH_redemption.72.md) (`STH_redemption.72`)
- depth 4: [Romulans Backs Down](https://www.stnewhorizons.org/ai/events/STH_redemption.74.md) (`STH_redemption.74`)
- depth 4: [Starfleet Exposes a Romulan theat](https://www.stnewhorizons.org/ai/events/STH_redemption.75.md) (`STH_redemption.75`)
- depth 5: [Federation Repel Romulans](https://www.stnewhorizons.org/ai/events/STH_redemption.70.md) (`STH_redemption.70`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
