# Incoming Message

- **Type:** Event
- **ID:** `STH_redemption.73`
- **Listed in:** [Events > STH_redemption](https://www.stnewhorizons.org/ai/events/groups/sth-redemption.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.73](https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.73)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_redemption` (faction: klingon, category: misc, 74 events)
- **Title:** Incoming Message (text key `STH_redemption.73.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `klingon_room` ([image](https://www.stnewhorizons.org/pictures/klingon_room.webp))
- **Source file:** `STH_redemption_events.txt`

## Description

Be advised Romulan Commander, we are not looking to start a war here today, nor are we massing on the border looking for conflict, but we cannot allow interference in a matter for the Klingon Empire.

Knowing the Klingons as we do, I suspect any public knowledge of your involvement will cause an adverse effect on the faction you are looking to support.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"united_federation_of_planets"* is set
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"redemption_event_tachyon_leader"* is set
    - Remember this as target *"redemption_event_tachyon_leader"*

## Options (2)

1. Reverse Course.
2. This means war.

## Option 1 of 2: Reverse Course.

Button text key: `STH_redemption.73.a`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"united_federation_of_planets"* is set
  - Trigger event [STH_redemption.74](https://www.stnewhorizons.org/ai/events/STH_redemption.74.md) after 2 days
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

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 5`

### Triggers events

- [Romulans Backs Down](https://www.stnewhorizons.org/ai/events/STH_redemption.74.md) (`STH_redemption.74`)

## Option 2 of 2: This means war.

Button text key: `STH_redemption.73.b`

### Effects

- **Add Casus Belli:**
  - Type: Cb Revenge
  - Who: Event Target:United Federation Of Planets
  - `days = 360`
- **Declare War:**
  - **Target:** event_target:united_federation_of_planets
  - Attacker War Goal: Wg Revenge
- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - Trigger event [STH_redemption.75](https://www.stnewhorizons.org/ai/events/STH_redemption.75.md) after 2 days

### Triggers events

- [Starfleet Exposes a Romulan theat](https://www.stnewhorizons.org/ai/events/STH_redemption.75.md) (`STH_redemption.75`)

## Triggered By (1)

Events that fire this event:

- [... Tasha?](https://www.stnewhorizons.org/ai/events/STH_redemption.68.md) (`STH_redemption.68`) - via option 3 "We will not be backing down."

## Triggers (2)

Events this event fires:

- [Romulans Backs Down](https://www.stnewhorizons.org/ai/events/STH_redemption.74.md) (`STH_redemption.74`) - from option 1
- [Starfleet Exposes a Romulan theat](https://www.stnewhorizons.org/ai/events/STH_redemption.75.md) (`STH_redemption.75`) - from option 2

## Event Chain

Part of a chain of 10 events linked by triggering. Chain start: [Cloak Ship Detected](https://www.stnewhorizons.org/ai/events/STH_redemption.64.md) (`STH_redemption.64`); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Cloak Ship Detected](https://www.stnewhorizons.org/ai/events/STH_redemption.64.md) (`STH_redemption.64`)
- depth 1: [Fleet Detected!](https://www.stnewhorizons.org/ai/events/STH_redemption.67.md) (`STH_redemption.67`)
- depth 2: [... Tasha?](https://www.stnewhorizons.org/ai/events/STH_redemption.68.md) (`STH_redemption.68`)
- depth 2: [Cloaked Fleet Retreats](https://www.stnewhorizons.org/ai/events/STH_redemption.69.md) (`STH_redemption.69`)
- depth 3: [Starfleet Backs Down](https://www.stnewhorizons.org/ai/events/STH_redemption.71.md) (`STH_redemption.71`)
- depth 3: [Incoming Message](https://www.stnewhorizons.org/ai/events/STH_redemption.73.md) (`STH_redemption.73`) <- **this event**
- depth 4: [Starfleet Backs Down](https://www.stnewhorizons.org/ai/events/STH_redemption.72.md) (`STH_redemption.72`)
- depth 4: [Romulans Backs Down](https://www.stnewhorizons.org/ai/events/STH_redemption.74.md) (`STH_redemption.74`)
- depth 4: [Starfleet Exposes a Romulan theat](https://www.stnewhorizons.org/ai/events/STH_redemption.75.md) (`STH_redemption.75`)
- depth 5: [Federation Repel Romulans](https://www.stnewhorizons.org/ai/events/STH_redemption.70.md) (`STH_redemption.70`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
