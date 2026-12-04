# Special Project Completed

- **Type:** Event
- **ID:** `anomaly.4141`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4141](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4141)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Special Project Completed (text key `PROJECT_COMPLETE`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_star_chart` ([image](https://www.stnewhorizons.org/pictures/star_chart.webp))
- **Source file:** `anomaly_events_5.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Who would've thought? The texts we found were more teachings from "Telisa the Teller of Tales." This time it's a collection of philosophical ponderings and analysis on larger questions.

Her teachings have provided us with much insight into how to better gain political results via applying different states of mind and use larger scale questions as a focus for reform.

**Condition** (this text is used if):

- Country flag *"masters_writings_politics_found"* is set OR Country flag *"masters_writings_diplomacy_found"* is set OR Country flag *"masters_writings_war_found"* is set

## Description variant 2 of 2

After many weeks of study, our expert linguists have unearthed the meaning behind the documents found on \[From.From.From.GetName\]. The documents were philosophical ponderings by a famous scholar, only referred to as "Telisa the Teller of Tales."

Her teachings have provided us with much insight into how to better gain political results via applying different states of mind and use larger scale questions as a focus for reform.

**Condition** (this text is used if):

- **None of these:**
  - Country flag *"masters_writings_politics_found"* is set
  - Country flag *"masters_writings_diplomacy_found"* is set
  - Country flag *"masters_writings_war_found"* is set

## Options (1)

1. Splendid!

## Option 1 of 1: Splendid!

Button text key: `SPLENDID`

### Effects

- **Gain monthly resources (scaled):**
  - Resource: Unity
  - `value = 12`
  - `min = 150`
  - `max = 1000`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
