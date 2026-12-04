# House Conflict Remains

- **Type:** Event
- **ID:** `STH_klingon_houses.3012`
- **Listed in:** [Events > STH_klingon_houses](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-houses.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_houses&selectedEvent=STH_klingon_houses.3012](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_houses&selectedEvent=STH_klingon_houses.3012)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_houses` (faction: klingon, category: misc, 88 events)
- **Title:** House Conflict Remains (text key `STH_klingon_houses.3012.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_klingon_council` ([image](https://www.stnewhorizons.org/pictures/klingon_council.webp))
- **Source file:** `STH_klingon_houses.txt`

## Description

Our efforts to bring peace to the quarreling Houses has unfortunately not been successful. Both parties remain at odds with one another, a position that ultimately weakens the Empire as this will likely evolve into a full-blown feud between the Houses.

## Trigger Conditions

The event can only fire if:

- Country flag *"klingon_empire"* is set

## Options (1)

1. This matter has been resolved.

## Option 1 of 1: This matter has been resolved.

Button text key: `STH_klingon_houses.3011.a`

### Effects

- Set country flag *"great_house_flavour_cooldown"* (900 days)
- Small Fixed Unity Reward: **yes**
- **Random Subject:**
  - **Where:**
    - Is Great House Country: **yes**
    - Country flag *"great_house_defender"* is set
  - **Randomly choose one of:**
    - **33:**
      - Apply opinion modifier *"opinion_minor_family_insult"* towards Target "great house accuser"
    - **33:**
      - Apply opinion modifier *"opinion_medium_family_insult"* towards Target "great house accuser"
    - **33:**
      - Apply opinion modifier *"opinion_large_house_insulted"* towards Target "great house accuser"
  - **Random Agreement:**
    - **Where:**
      - **The owner:**
        - Is the same as Target "klingon empire"
      - **Target:**
        - Is the same as The root scope
    - -15 Add Loyalty
- **Random Subject:**
  - **Where:**
    - Is Great House Country: **yes**
    - Country flag *"great_house_accuser"* is set
  - **Randomly choose one of:**
    - **33:**
      - Apply opinion modifier *"opinion_minor_family_insult"* towards Target "great house defender"
    - **33:**
      - Apply opinion modifier *"opinion_medium_family_insult"* towards Target "great house defender"
    - **33:**
      - Apply opinion modifier *"opinion_large_house_insulted"* towards Target "great house defender"
  - **Set Relation Flag:**
    - Who: Event Target:Great House Defender
    - Flag: HouseFeud
  - **Random Agreement:**
    - **Where:**
      - **The owner:**
        - Is the same as Target "klingon empire"
      - **Target:**
        - Is the same as The root scope
    - -15 Add Loyalty

### Flags set

`great_house_flavour_cooldown`

## Triggered By (1)

Events that fire this event:

- [Klingon House Politics](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3010.md) (`STH_klingon_houses.3010`) - via option 1 "We shall negotiate a suitable outcome."

## Event Chain

Part of a chain of 46 events linked by triggering. Chain start: [High Stewardship within the Empire](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.300.md) (`STH_klingon_houses.300`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [High Stewardship within the Empire](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.300.md) (`STH_klingon_houses.300`)
- depth 1: [`STH_klingon_mechanics_new.400`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.400.md)
- depth 2: [Klingon House Politics](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3025.md) (`STH_klingon_houses.3025`)
- depth 3: [`STH_klingon_houses.3000`](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3000.md)
- depth 4: [Klingon House Politics](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3010.md) (`STH_klingon_houses.3010`)
- depth 5: [House Conflict Remains](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3012.md) (`STH_klingon_houses.3012`) <- **this event**

## Flags set by this event

`great_house_flavour_cooldown`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
