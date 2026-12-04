# The Rulers of the Water Plains

- **Type:** Event
- **ID:** `anomaly.4104`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4104](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4104)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** The Rulers of the Water Plains (text key `anomaly.4100.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `fromfrom`
- **Picture:** `GFX_evt_continental` ([image](https://www.stnewhorizons.org/pictures/continental_planet.webp))
- **Source file:** `anomaly_events_5.txt`

## Description

The animals have been difficult to work with. While we have been as gentle as possible in our advance, some of them still flee and resist. We have gathered the calmer specimens and made them work the earth for tests. Some rejected that too. We now have a small selection of individuals that are willing to help us, but they will not be as effective as the entire herd.

The way we enslaved these animals may paint us in a bad light, once word spreads to the general populace.

## Options (1)

1. Always something.

## Option 1 of 1: Always something.

Button text key: `anomaly.4104.a`

### Effects

- **The source's source:**
  - Apply modifier **"Reluctant Animal Labor"** for -1 days
- **If the following is true:**
  - Has active modifier **Extremely Negative Media Coverage**
- **Then do:**
  - Remove modifier **"Extremely Negative Media Coverage"**
  - Apply modifier **"Extremely Negative Media Coverage"** for 7200 days
- **If the following is true:**
  - Has active modifier **Very Negative Media Coverage**
- **Then do:**
  - Remove modifier **"Very Negative Media Coverage"**
  - Apply modifier **"Extremely Negative Media Coverage"** for 7200 days
- **If the following is true:**
  - Has active modifier **Negative Media Coverage**
- **Then do:**
  - Remove modifier **"Negative Media Coverage"**
  - Apply modifier **"Very Negative Media Coverage"** for 7200 days
- **If the following is true:**
  - **None of these:**
    - Has active modifier **Extremely Positive Media Coverage**
    - Has active modifier **Very Positive Media Coverage**
    - Has active modifier **Positive Media Coverage**
    - Has active modifier **Negative Media Coverage**
    - Has active modifier **Very Negative Media Coverage**
    - Has active modifier **Extremely Negative Media Coverage**
- **Then do:**
  - Apply modifier **"Negative Media Coverage"** for 7200 days
- **If the following is true:**
  - Has active modifier **Positive Media Coverage**
- **Then do:**
  - Remove modifier **"Positive Media Coverage"**
- **If the following is true:**
  - Has active modifier **Very Positive Media Coverage**
- **Then do:**
  - Remove modifier **"Very Positive Media Coverage"**
  - Apply modifier **"Positive Media Coverage"** for 7200 days
- **If the following is true:**
  - Has active modifier **Extremely Positive Media Coverage**
- **Then do:**
  - Remove modifier **"Extremely Positive Media Coverage"**
  - Apply modifier **"Very Positive Media Coverage"** for 7200 days

## Triggered By (1)

Events that fire this event:

- [The Rulers of the Water Plains](https://www.stnewhorizons.org/ai/events/anomaly.4100.md) (`anomaly.4100`) - via option 2 "Try to domesticate them right away."

## Event Chain

Part of a chain of 79 events linked by triggering. Chain start: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`)
- depth 1: [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`)
- depth 2: [Life Finds a Way](https://www.stnewhorizons.org/ai/events/anomaly.4000.md) (`anomaly.4000`)
- depth 3: [Contact Report: Planetary Animalia](https://www.stnewhorizons.org/ai/events/story.3.md) (`story.3`)
- depth 4: [The Rulers of the Water Plains](https://www.stnewhorizons.org/ai/events/anomaly.4100.md) (`anomaly.4100`)
- depth 5: [The Rulers of the Water Plains](https://www.stnewhorizons.org/ai/events/anomaly.4104.md) (`anomaly.4104`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
