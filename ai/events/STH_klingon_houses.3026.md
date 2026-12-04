# Klingon House Politics

- **Type:** Event
- **ID:** `STH_klingon_houses.3026`
- **Listed in:** [Events > STH_klingon_houses](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-houses.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_houses&selectedEvent=STH_klingon_houses.3026](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_houses&selectedEvent=STH_klingon_houses.3026)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_houses` (faction: klingon, category: misc, 88 events)
- **Title:** Klingon House Politics (text key `STH_klingon_houses.3026.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `kc_alliance_ship_room` ([image](https://www.stnewhorizons.org/pictures/kc_alliance_ship_room.webp))
- **Source file:** `STH_klingon_houses.txt`

## Description

Chancellor, I come before this High Council to report the death of one of our House warriors in combat with another soldier from \[great_house_defender.GetName\]. The leadership of \[great_house_accuser.GetName\] consider this an act of murder and we demand that \[great_house_defender.GetName\] are suitably punished by the Empire.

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
2. Your warrior should have fought harder.
3. The warrior will be executed for this act.

## Option 1 of 3: Was this honourable combat?

Button text key: `STH_klingon_houses.3026.a`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** The battle was a ritual combat, but I do not believe this should be taken into account.

## Option 2 of 3: Your warrior should have fought harder.

Button text key: `STH_klingon_houses.3026.b`

### Effects

- **Response text:** We will not forgive this act.
- Set country flag *"great_house_flavour_cooldown"* (900 days)
- **Random Subject:**
  - **Where:**
    - Is Great House Country: **yes**
    - Country flag *"great_house_accuser"* is set
  - Apply opinion modifier *"opinion_house_unfairly_favoured_high"* towards Target "great house defender"
  - Apply opinion modifier *"opinion_house_unfairly_favoured_high"* towards Target "klingon empire"
  - **Every Relation:**
    - **Where:**
      - **Has Relation Flag:**
        - Who: THIS
        - Flag: HouseAlliance
    - Apply opinion modifier *"opinion_house_unfairly_favoured_low"* towards Target "klingon empire"
- **Random Subject:**
  - **Where:**
    - Is Great House Country: **yes**
    - Country flag *"great_house_defender"* is set
  - Apply opinion modifier *"opinion_house_disloyalty"* towards Target "great house accuser"
  - Apply opinion modifier *"opinion_house_sided_with_us"* towards Target "klingon empire"
  - **Every Relation:**
    - **Where:**
      - **Has Relation Flag:**
        - Who: THIS
        - Flag: HouseAlliance
    - Apply opinion modifier *"opinion_house_supported_our_ally"* towards Target "klingon empire"
  - **Random Agreement:**
    - **Where:**
      - **The owner:**
        - Is the same as Target "klingon empire"
      - **Target:**
        - Is the same as The root scope
    - +16 Add Loyalty

### Flags set

`great_house_flavour_cooldown`

## Option 3 of 3: The warrior will be executed for this act.

Button text key: `STH_klingon_houses.3026.c`

### Effects

- Set country flag *"great_house_flavour_cooldown"* (900 days)
- **Random Subject:**
  - **Where:**
    - Is Great House Country: **yes**
    - Country flag *"great_house_defender"* is set
  - **Pick a random owned leader:**
    - **Where:**
      - Is the ruler OR Is Stnh Commander: OR Leader Class: Official
    - **Kill leader:**
      - Show Notification: **yes**
  - Apply opinion modifier *"opinion_house_promotion_bad"* towards Target "klingon empire"
  - Apply opinion modifier *"opinion_house_unfairly_favoured_high"* towards Target "klingon empire"
  - **Set Subject Of:**
    - Who: Root.Owner
    - Preset: Great House Disloyal
  - **The overlord:**
    - **Every Agreement:**
      - **Where:**
        - Agreement Preset: Great House Disloyal
      - **Set Agreement Preset:**
        - Preset: Great House Disloyal
        - Apply Terms: **yes**
  - **Every Relation:**
    - **Where:**
      - **Has Relation Flag:**
        - Who: THIS
        - Flag: HouseAlliance
    - Apply opinion modifier *"opinion_house_supported_our_ally"* towards Target "klingon empire"
- **Random Subject:**
  - **Where:**
    - Is Great House Country: **yes**
    - Country flag *"great_house_accuser"* is set
  - Apply opinion modifier *"opinion_med_house_honour"* towards Target "klingon empire"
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

## Event Chain

Part of a chain of 46 events linked by triggering. Chain start: [High Stewardship within the Empire](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.300.md) (`STH_klingon_houses.300`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [High Stewardship within the Empire](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.300.md) (`STH_klingon_houses.300`)
- depth 1: [`STH_klingon_mechanics_new.400`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.400.md)
- depth 2: [Klingon House Politics](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3025.md) (`STH_klingon_houses.3025`)
- depth 3: [`STH_klingon_houses.3000`](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3000.md)
- depth 4: [Klingon House Politics](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3026.md) (`STH_klingon_houses.3026`) <- **this event**

## Flags set by this event

`great_house_accuser`, `great_house_defender`, `great_house_flavour_cooldown`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
