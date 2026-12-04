# A Great House has accepted a bribe

- **Type:** Event
- **ID:** `STH_klingon_mechanics_new.304`
- **Listed in:** [Events > STH_klingon_mechanics_new](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-mechanics-new.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.304](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.304)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_mechanics_new` (faction: klingon, category: misc, 54 events)
- **Title:** A Great House has accepted a bribe (text key `STH_klingon_mechanics_new.304.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_qoNos` ([image](https://www.stnewhorizons.org/pictures/qoNos.webp))
- **Source file:** `STH_klingon_mechanics2.txt`

## Description

Lord Chancellor, our spies have confirmed that one of our Great Houses, \[factionCountryTempBribe.GetName\], has accepted a bribe from \[klingon_houses_bribe_country.GetName\] in a bid to form a closer bond.

As they did not openly disclose this contact we can only assume that they are colluding against the Empire!

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"factionCountryTempBribe"* is set
  - Remember this as target *"factionCountryTempBribe"*
- Apply opinion modifier *"opinion_house_dishonourable_action"* towards The root scope
- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_houses_bribe_country"* is set
  - Remember this as target *"klingon_houses_bribe_country"*

## Options (2)

1. Punish them!
2. We do not fair challenge!

## Option 1 of 2: Punish them!

Button text key: `STH_klingon_mechanics_new.304.a`

### Effects

- Apply opinion modifier *"opinion_house_dishonourable_action"* towards Target "klingon houses bribe country"
- **Target "factionCountryTempBribe":**
  - Apply opinion modifier *"opinion_medium_family_insult"* towards Target "klingon empire"

## Option 2 of 2: We do not fair challenge!

Button text key: `STH_klingon_mechanics_new.304.b`

### Effects

- Medium Fixed Unity Reward: **yes**
- **Target "factionCountryTempBribe":**
  - Apply opinion modifier *"opinion_minor_family_insult"* towards Target "klingon empire"

## Triggered By (1)

Events that fire this event:

- [Donation has been accepted](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.301.md) (`STH_klingon_mechanics_new.301`) - via option 1 "A wise decision."

## Event Chain

Part of a chain of 46 events linked by triggering. Chain start: [High Stewardship within the Empire](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.300.md) (`STH_klingon_houses.300`); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [High Stewardship within the Empire](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.300.md) (`STH_klingon_houses.300`)
- depth 1: [`STH_klingon_mechanics_new.400`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.400.md)
- depth 2: [Planet Administration](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.101.md) (`STH_klingon_mechanics_new.101`)
- depth 3: [The \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.100.md) (`STH_klingon_mechanics_new.100`)
- depth 4: [`STH_klingon_mechanics_new.90`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.90.md)
- depth 5: [Incoming Message](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.300.md) (`STH_klingon_mechanics_new.300`)
- depth 6: [Donation has been accepted](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.301.md) (`STH_klingon_mechanics_new.301`)
- depth 7: [A Great House has accepted a bribe](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.304.md) (`STH_klingon_mechanics_new.304`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
