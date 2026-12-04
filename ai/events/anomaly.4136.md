# Special Project Completed

- **Type:** Event
- **ID:** `anomaly.4136`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4136](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4136)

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

It seems that the text we found on \[From.From.From.GetName\] is another piece created by "Telisa the Teller of Tales."The documents explicitly details how you can refocus infrastructure and shape society. She meant that by having everyone sacrifice some of their comfort for the greater good the nation will flourish.

**Condition** (this text is used if):

- Country flag *"masters_writings_philosophy_found"* is set OR Country flag *"masters_writings_diplomacy_found"* is set OR Country flag *"masters_writings_war_found"* is set

## Description variant 2 of 2

Having had our linguistics experts hard at work for months, we've finally succeeded in translating the works found on \[From.From.From.GetName\].The papers are the teachings of an alien scholar only referred to as "Telisa the Teller of Tales." All mentions of her points to her being a famous philosopher and overall expert on society and relations.

The documents explicitly details how you can refocus infrastructure and shape society. She meant that by having everyone sacrifice some of their comfort for the greater good the nation will flourish.

**Condition** (this text is used if):

- **None of these:**
  - Country flag *"masters_writings_philosophy_found"* is set
  - Country flag *"masters_writings_diplomacy_found"* is set
  - Country flag *"masters_writings_war_found"* is set

## Options (1)

1. Splendid!

## Option 1 of 1: Splendid!

Button text key: `SPLENDID`

**Tooltip:** *Gives access to the Master's Teachings: The Greater Good Empire Edict.* (key `anomaly.4136.a.tooltip`)

### Effects

- ***Behind the scenes:***
  - Set country flag *"edict_masters_writings_politics"*

### Flags set

`edict_masters_writings_politics`

## Flags set by this event

`edict_masters_writings_politics`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
