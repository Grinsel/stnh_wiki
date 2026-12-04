# Klingon House Politics

- **Type:** Event
- **ID:** `STH_klingon_houses.3027`
- **Listed in:** [Events > STH_klingon_houses](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-houses.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_houses&selectedEvent=STH_klingon_houses.3027](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_houses&selectedEvent=STH_klingon_houses.3027)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_houses` (faction: klingon, category: misc, 88 events)
- **Title:** Klingon House Politics (text key `STH_klingon_houses.3027.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `kc_alliance_ship_room` ([image](https://www.stnewhorizons.org/pictures/kc_alliance_ship_room.webp))
- **Source file:** `STH_klingon_houses.txt`

## Description

My Chancellor, it is with great regret that \[great_house_defender.GetName\] must inform you that \[great_house_accuser.GetName\] harbours a murderer within their ranks. One of their cowards killed a member of our noble family whilst his back was turned and they were defenseless. This act is best suited to that of a Romulan and has no place being conducted by a Klingon.

This must not go unpunished and we demand justice.

## Trigger Conditions

The event can only fire if:

- Country flag *"klingon_empire"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Subject:**
  - **Where:**
    - Is Great House Country: **yes**
  - Remember this as target *"great_house_defender"*
  - Set country flag *"great_house_defender"* (5 days)
- **Random Subject:**
  - **Where:**
    - Is Great House Country: **yes**
    - **Not:** Country flag *"great_house_defender"* is set
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 5`
      - **Opinion Level:**
        - Who: Event Target:Great House Defender
        - Level: at most neutral
  - Remember this as target *"great_house_accuser"*
  - Set country flag *"great_house_accuser"* (5 days)

## Options (3)

1. Was this honourable combat?
2. This matter should be solved in battle.
3. Their House leader shall die for this dishonour!

## Option 1 of 3: Was this honourable combat?

Button text key: `STH_klingon_houses.3027.a`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** No my Lord, our warrior was slain when he was unable to fight back, this was a dishonourable act.

## Option 2 of 3: This matter should be solved in battle.

Button text key: `STH_klingon_houses.3027.b`

### Requires

The option can only be picked if:

- Has Unity: Amount: more than 100

### Effects

- Set country flag *"great_house_flavour_cooldown"* (900 days)
- Medium Fixed Unity Cost: **yes**
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **10:**
      - **Modifier:**
        - `factor = 10`
        - **Target "great house accuser.ruler":**
          - Has Total Skill: at least 3
      - Trigger event [STH_klingon_houses.3028](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3028.md) after 2 days
    - **10:**
      - **Modifier:**
        - `factor = 20`
        - **Target "great house defender.ruler":**
          - Has Total Skill: at least 3
      - Trigger event [STH_klingon_houses.3029](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3029.md) after 2 days

### Triggers events

- [STH_klingon_houses.3028.name](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3028.md) (`STH_klingon_houses.3028`)
- [Ritual Combat](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3029.md) (`STH_klingon_houses.3029`)

### Flags set

`great_house_flavour_cooldown`

## Option 3 of 3: Their House leader shall die for this dishonour!

Button text key: `STH_klingon_houses.3027.c`

### Effects

- Set country flag *"great_house_flavour_cooldown"* (900 days)
- **Random Subject:**
  - **Where:**
    - Is Great House Country: **yes**
    - Country flag *"great_house_accuser"* is set
  - **Pick a random owned leader:**
    - **Where:**
      - Is the ruler OR Is Stnh Commander: OR Leader Class: Official
    - **Kill leader:**
      - Show Notification: **yes**
  - Apply opinion modifier *"opinion_house_unfairly_favoured_low"* towards Target "klingon empire"
- **Random Subject:**
  - **Where:**
    - Is Great House Country: **yes**
    - Country flag *"great_house_accuser"* is set
  - Apply opinion modifier *"opinion_house_sided_with_us"* towards Target "klingon empire"
  - **Random Agreement:**
    - **Where:**
      - **The owner:**
        - Is the same as Target "klingon empire"
      - **Target:**
        - Is the same as The root scope
    - +35 Add Loyalty

### Flags set

`great_house_flavour_cooldown`

## Triggered By (1)

Events that fire this event:

- [`STH_klingon_houses.3000`](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3000.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [STH_klingon_houses.3028.name](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3028.md) (`STH_klingon_houses.3028`) - from option 2
- [Ritual Combat](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3029.md) (`STH_klingon_houses.3029`) - from option 2

## Event Chain

Part of a chain of 46 events linked by triggering. Chain start: [High Stewardship within the Empire](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.300.md) (`STH_klingon_houses.300`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [High Stewardship within the Empire](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.300.md) (`STH_klingon_houses.300`)
- depth 1: [`STH_klingon_mechanics_new.400`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.400.md)
- depth 2: [Klingon House Politics](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3025.md) (`STH_klingon_houses.3025`)
- depth 3: [`STH_klingon_houses.3000`](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3000.md)
- depth 4: [Klingon House Politics](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3027.md) (`STH_klingon_houses.3027`) <- **this event**

## Flags set by this event

`great_house_accuser`, `great_house_defender`, `great_house_flavour_cooldown`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
