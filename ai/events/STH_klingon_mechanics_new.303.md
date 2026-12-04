# A Great House has rejected a bribe

- **Type:** Event
- **ID:** `STH_klingon_mechanics_new.303`
- **Listed in:** [Events > STH_klingon_mechanics_new](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-mechanics-new.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.303](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.303)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_mechanics_new` (faction: klingon, category: misc, 54 events)
- **Title:** A Great House has rejected a bribe (text key `STH_klingon_mechanics_new.303.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_qoNos` ([image](https://www.stnewhorizons.org/pictures/qoNos.webp))
- **Source file:** `STH_klingon_mechanics2.txt`

## Description

It appears that a foreign power is attempting to forge a closer relationship with \[factionCountryTempBribe.GetName\].

The dishonourable fools of \[klingon_houses_bribe_country.GetName\] underestimated the loyalty of \[factionCountryTempBribe.GetName\] and the unity of the Klingon Empire!

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"bribe_country"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"factionCountryTempBribe"* is set
  - Remember this as target *"factionCountryTempBribe"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_houses_bribe_country"* is set
  - Remember this as target *"klingon_houses_bribe_country"*

## Options (2)

1. Reward \[factionCountryTempBribe.GetName\].
2. The Empire is strong!

## Option 1 of 2: Reward \[factionCountryTempBribe.GetName\].

Button text key: `STH_klingon_mechanics_new.303.a`

### Requires

The option can only be picked if:

- Has Alloys: Amount: at least 500

### Effects

- Medium Fixed Alloys Cost: **yes**
- Apply opinion modifier *"opinion_house_sided_with_us"* towards Target "factionCountryTempBribe"
- Apply opinion modifier *"opinion_house_dishonourable_action"* towards Target "klingon houses bribe country"
- **Target "factionCountryTempBribe":**
  - Medium Plus Fixed Alloys Reward: **yes**
  - Apply opinion modifier *"opinion_house_sided_with_us"* towards Target "klingon empire"

## Option 2 of 2: The Empire is strong!

Button text key: `STH_klingon_mechanics_new.303.b`

### Effects

- Apply opinion modifier *"opinion_house_dishonourable_action"* towards Target "klingon houses bribe country"

## Triggered By (1)

Events that fire this event:

- [Donation has been rejected](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.302.md) (`STH_klingon_mechanics_new.302`) - via option 1 "A wise decision."

## Event Chain

Part of a chain of 46 events linked by triggering. Chain start: [High Stewardship within the Empire](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.300.md) (`STH_klingon_houses.300`); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [High Stewardship within the Empire](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.300.md) (`STH_klingon_houses.300`)
- depth 1: [`STH_klingon_mechanics_new.400`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.400.md)
- depth 2: [Planet Administration](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.101.md) (`STH_klingon_mechanics_new.101`)
- depth 3: [The \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.100.md) (`STH_klingon_mechanics_new.100`)
- depth 4: [`STH_klingon_mechanics_new.90`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.90.md)
- depth 5: [Incoming Message](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.300.md) (`STH_klingon_mechanics_new.300`)
- depth 6: [Donation has been rejected](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.302.md) (`STH_klingon_mechanics_new.302`)
- depth 7: [A Great House has rejected a bribe](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.303.md) (`STH_klingon_mechanics_new.303`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
