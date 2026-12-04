# Combat ends in statemate

- **Type:** Event
- **ID:** `STH_klingon_houses.3023`
- **Listed in:** [Events > STH_klingon_houses](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-houses.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_houses&selectedEvent=STH_klingon_houses.3023](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_houses&selectedEvent=STH_klingon_houses.3023)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_houses` (faction: klingon, category: misc, 88 events)
- **Title:** Combat ends in statemate (text key `STH_klingon_houses.3023.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_klingon_warrior_fight` ([image](https://www.stnewhorizons.org/pictures/klingon_warrior_fight.webp))
- **Source file:** `STH_klingon_houses.txt`

## Description

Following fierce combat, with both warriors giving their all there was no clear winner in the battle between both Houses. As such the Empire rules that neither House can stand victorious and the matter between both Houses should be considered resolved. Victory can only go to the victor!

## Trigger Conditions

The event can only fire if:

- Country flag *"klingon_empire"* is set

## Options (1)

1. This matter stands closed.

## Option 1 of 1: This matter stands closed.

Button text key: `STH_klingon_houses.3023.a`

### Effects

- **Random Subject:**
  - **Where:**
    - Country flag *"great_house_defender"* is set
  - **Pick a random owned leader:**
    - **Where:**
      - Is the ruler
    - +300 Add Experience
  - Apply opinion modifier *"opinion_honour_satisfied"* towards Target "great house accuser"
  - Apply opinion modifier *"opinion_honour_satisfied"* towards Target "klingon empire"
  - **Remove Relation Flag:**
    - Who: Event Target:Great House Accuser
    - Flag: HouseFeud
  - **Random Agreement:**
    - **Where:**
      - **The owner:**
        - Is the same as Target "klingon empire"
      - **Target:**
        - Is the same as Target "great house defender"
    - +7 Add Loyalty
- **Random Subject:**
  - **Where:**
    - Country flag *"great_house_accuser"* is set
  - **Pick a random owned leader:**
    - **Where:**
      - Is the ruler
    - +300 Add Experience
  - Apply opinion modifier *"opinion_honour_satisfied"* towards Target "great house defender"
  - Apply opinion modifier *"opinion_honour_satisfied"* towards Target "klingon empire"
  - **Remove Relation Flag:**
    - Who: Event Target:Great House Defender
    - Flag: HouseFeud
  - **Random Agreement:**
    - **Where:**
      - **The owner:**
        - Is the same as Target "klingon empire"
      - **Target:**
        - Is the same as Target "great house defender"
    - +7 Add Loyalty

## Triggered By (1)

Events that fire this event:

- [Klingon House Politics](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3020.md) (`STH_klingon_houses.3020`) - via option 1 "This will be settled via combat."

## Event Chain

Part of a chain of 46 events linked by triggering. Chain start: [High Stewardship within the Empire](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.300.md) (`STH_klingon_houses.300`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [High Stewardship within the Empire](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.300.md) (`STH_klingon_houses.300`)
- depth 1: [`STH_klingon_mechanics_new.400`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.400.md)
- depth 2: [Klingon House Politics](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3025.md) (`STH_klingon_houses.3025`)
- depth 3: [`STH_klingon_houses.3000`](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3000.md)
- depth 4: [Klingon House Politics](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3020.md) (`STH_klingon_houses.3020`)
- depth 5: [Combat ends in statemate](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3023.md) (`STH_klingon_houses.3023`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
