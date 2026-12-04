# Federation Repel Romulans

- **Type:** Event
- **ID:** `STH_redemption.70`
- **Listed in:** [Events > STH_redemption](https://www.stnewhorizons.org/ai/events/groups/sth-redemption.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.70](https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.70)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_redemption` (faction: klingon, category: misc, 74 events)
- **Title:** Federation Repel Romulans (text key `STH_redemption.70.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_starfleetTNG` ([image](https://www.stnewhorizons.org/pictures/starfleetTNG+Era.webp))
- **Source file:** `STH_redemption_events.txt`

## Description

Our faith in Starfleet has been rewarded! The Federation fleet has reported in that they have successfully deterred a suspected Romulan fleet from crossing into our space to aid our foes.

## Options (1)

1. Glory to them.

## Option 1 of 1: Glory to them.

Button text key: `STH_redemption.70.a`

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
- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - **If the following is true:**
    - Country flag *"redemption_event_gowron"* is set
  - **Then do:**
    - **Pick a random owned leader:**
      - **Where:**
        - Leader flag *"gowronLeader"* is set
      - Remember this as target *"gowronLeader"*
    - Assign leader: Target "gowronLeader"
  - **If the following is true:**
    - Country flag *"redemption_event_duras"* is set
  - **Then do:**
    - **Pick a random owned leader:**
      - **Where:**
        - Leader flag *"durasLeader"* is set
      - Remember this as target *"durasLeader"*
    - Assign leader: Target "durasLeader"

## Triggered By (1)

Events that fire this event:

- [Romulans Backs Down](https://www.stnewhorizons.org/ai/events/STH_redemption.74.md) (`STH_redemption.74`) - via option 1 "The fleet has done its job."

## Event Chain

Part of a chain of 10 events linked by triggering. Chain start: [Cloak Ship Detected](https://www.stnewhorizons.org/ai/events/STH_redemption.64.md) (`STH_redemption.64`); this event is at depth 5.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Cloak Ship Detected](https://www.stnewhorizons.org/ai/events/STH_redemption.64.md) (`STH_redemption.64`)
- depth 1: [Fleet Detected!](https://www.stnewhorizons.org/ai/events/STH_redemption.67.md) (`STH_redemption.67`)
- depth 2: [... Tasha?](https://www.stnewhorizons.org/ai/events/STH_redemption.68.md) (`STH_redemption.68`)
- depth 2: [Cloaked Fleet Retreats](https://www.stnewhorizons.org/ai/events/STH_redemption.69.md) (`STH_redemption.69`)
- depth 3: [Starfleet Backs Down](https://www.stnewhorizons.org/ai/events/STH_redemption.71.md) (`STH_redemption.71`)
- depth 3: [Incoming Message](https://www.stnewhorizons.org/ai/events/STH_redemption.73.md) (`STH_redemption.73`)
- depth 4: [Starfleet Backs Down](https://www.stnewhorizons.org/ai/events/STH_redemption.72.md) (`STH_redemption.72`)
- depth 4: [Romulans Backs Down](https://www.stnewhorizons.org/ai/events/STH_redemption.74.md) (`STH_redemption.74`)
- depth 4: [Starfleet Exposes a Romulan theat](https://www.stnewhorizons.org/ai/events/STH_redemption.75.md) (`STH_redemption.75`)
- depth 5: [Federation Repel Romulans](https://www.stnewhorizons.org/ai/events/STH_redemption.70.md) (`STH_redemption.70`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
