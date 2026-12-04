# Klingon House Politics

- **Type:** Event
- **ID:** `STH_klingon_houses.3020`
- **Listed in:** [Events > STH_klingon_houses](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-houses.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_houses&selectedEvent=STH_klingon_houses.3020](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_houses&selectedEvent=STH_klingon_houses.3020)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_houses` (faction: klingon, category: misc, 88 events)
- **Title:** Klingon House Politics (text key `STH_klingon_houses.3020.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `kc_alliance_ship_room` ([image](https://www.stnewhorizons.org/pictures/kc_alliance_ship_room.webp))
- **Source file:** `STH_klingon_houses.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

\[Root.GetRulerTitle\] \[Root.GetRulerName\] I \[great_house_accuser.ruler\] of \[great_house_accuser.GetName\] stand before the High Council today accusing the insulant \[great_house_defender.GetName\] of doing us a great insult during the last council session. Their false accusations against us have insulted our name and the honour of our house. We demand that justice is served.

## Description variant 2 of 2

\[Root.GetRulerTitle\] \[Root.GetRulerName\] I \[great_house_accuser.ruler\] of \[great_house_accuser.GetName\] stand before you all today accusing the fools in \[great_house_defender.GetName\] they have broken off the marriage ceremony from a member of their house to one of ours. Their claims that we are not worthy of uniting the houses deeply wounds us.

We ask the council for justice.

## Trigger Conditions

The event can only fire if:

- Country flag *"klingon_empire"* is set
- **Count Subject:**
  - Count: at least 3

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **50:**
    - Set country flag *"STH_klingon_houses.3020_insult"* (5 days)
  - **50:**
    - Set country flag *"STH_klingon_houses.3020_refused"* (5 days)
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

1. This will be settled via combat.
2. Force \[great_house_accuser.GetName\] to apologise.
3. Force \[great_house_defender.GetName\] to apologise.

## Option 1 of 3: This will be settled via combat.

Button text key: `STH_klingon_houses.3020.a`

### Requires

The option can only be picked if:

- Has Unity: Amount: more than 100

### Effects

- Set country flag *"great_house_flavour_cooldown"* (900 days)
- Medium Fixed Unity Cost: **yes**
- **Randomly choose one of:**
  - **15:**
    - Trigger event [STH_klingon_houses.3021](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3021.md) after 2 days
  - **15:**
    - Trigger event [STH_klingon_houses.3022](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3022.md) after 2 days
  - **70:**
    - Trigger event [STH_klingon_houses.3023](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3023.md) after 2 days

### Triggers events

- [Ritual Combat](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3021.md) (`STH_klingon_houses.3021`)
- [Ritual Combat](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3022.md) (`STH_klingon_houses.3022`)
- [Combat ends in statemate](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3023.md) (`STH_klingon_houses.3023`)

### Flags set

`great_house_flavour_cooldown`

## Option 2 of 3: Force \[great_house_accuser.GetName\] to apologise.

Button text key: `STH_klingon_houses.3020.b`

### Effects

- Set country flag *"great_house_flavour_cooldown"* (900 days)
- **Random Subject:**
  - **Where:**
    - Is Great House Country: **yes**
    - Country flag *"great_house_accuser"* is set
  - Apply opinion modifier *"opinion_medium_family_insult"* towards Target "great house defender"
  - Apply opinion modifier *"opinion_house_sided_against_us"* towards Target "klingon empire"
  - **Set Relation Flag:**
    - Who: Event Target:Great House Defender
    - Flag: HouseFeud
  - **Random Agreement:**
    - **Where:**
      - **The owner:**
        - Is the same as Target "klingon empire"
      - **Target:**
        - Is the same as The root scope
    - -40 Add Loyalty
- **Random Subject:**
  - **Where:**
    - Is Great House Country: **yes**
    - Country flag *"great_house_defender"* is set
  - Apply opinion modifier *"opinion_house_sided_with_us"* towards Target "klingon empire"
  - **Random Agreement:**
    - **Where:**
      - **The owner:**
        - Is the same as Target "klingon empire"
      - **Target:**
        - Is the same as The root scope
    - +20 Add Loyalty

### Flags set

`great_house_flavour_cooldown`

## Option 3 of 3: Force \[great_house_defender.GetName\] to apologise.

Button text key: `STH_klingon_houses.3020.c`

### Effects

- Set country flag *"great_house_flavour_cooldown"* (900 days)
- **Random Subject:**
  - **Where:**
    - Is Great House Country: **yes**
    - Country flag *"great_house_defender"* is set
  - Apply opinion modifier *"opinion_large_house_insulted"* towards Target "great house accuser"
  - Apply opinion modifier *"opinion_house_sided_against_us"* towards Target "klingon empire"
  - **Set Relation Flag:**
    - Who: Event Target:Great House Accuser
    - Flag: HouseFeud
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
    - +20 Add Loyalty

### Flags set

`great_house_flavour_cooldown`

## Triggered By (1)

Events that fire this event:

- [`STH_klingon_houses.3000`](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3000.md) - via its own effects (not a specific option)

## Triggers (3)

Events this event fires:

- [Ritual Combat](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3021.md) (`STH_klingon_houses.3021`) - from option 1
- [Ritual Combat](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3022.md) (`STH_klingon_houses.3022`) - from option 1
- [Combat ends in statemate](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3023.md) (`STH_klingon_houses.3023`) - from option 1

## Event Chain

Part of a chain of 46 events linked by triggering. Chain start: [High Stewardship within the Empire](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.300.md) (`STH_klingon_houses.300`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [High Stewardship within the Empire](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.300.md) (`STH_klingon_houses.300`)
- depth 1: [`STH_klingon_mechanics_new.400`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.400.md)
- depth 2: [Klingon House Politics](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3025.md) (`STH_klingon_houses.3025`)
- depth 3: [`STH_klingon_houses.3000`](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3000.md)
- depth 4: [Klingon House Politics](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3020.md) (`STH_klingon_houses.3020`) <- **this event**

## Flags set by this event

`great_house_accuser`, `great_house_defender`, `great_house_flavour_cooldown`, `STH_klingon_houses.3020_insult`, `STH_klingon_houses.3020_refused`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
