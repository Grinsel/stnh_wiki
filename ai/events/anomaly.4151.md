# Special Project Completed

- **Type:** Event
- **ID:** `anomaly.4151`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4151](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4151)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Special Project Completed (text key `PROJECT_COMPLETE`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from`
- **Picture:** `GFX_evt_smugglers_in_bar` ([image](https://www.stnewhorizons.org/pictures/smugglers_in_bar.webp))
- **Source file:** `anomaly_events_5.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Who would've thought? The texts we found were more teachings from "Telisa the Teller of Tales."

The documents we found were a collection of anecdotes, suggestions and techniques for how to optimally partake in interstellar diplomacy. She seemed to have believed that good trade and respectful communication would achieve great social advancements for all parties.

**Condition** (this text is used if):

- Country flag *"masters_writings_politics_found"* is set OR Country flag *"masters_writings_philosophy_found"* is set OR Country flag *"masters_writings_war_found"* is set

## Description variant 2 of 2

Our most talented linguists have been hard at work in translating the documents we found on \[From.From.From.GetName\]. The scribe behind these works is referred to as "Telisa the Teller of Tales," and it seems she was highly revered during her time.

The documents we found were a collection of anecdotes, suggestions and techniques for how to optimally partake in interstellar diplomacy. She seemed to have believed that good trade and respectful communication would achieve great social advancements for all parties.

**Condition** (this text is used if):

- **None of these:**
  - Country flag *"masters_writings_politics_found"* is set
  - Country flag *"masters_writings_philosophy_found"* is set
  - Country flag *"masters_writings_war_found"* is set

## Options (1)

1. Splendid!

## Option 1 of 1: Splendid!

Button text key: `SPLENDID`

**Tooltip:** *Gives access to the Master's Teachings: Diplomatic Trust Empire Edict.* (key `anomaly.4151.a.tooltip`)

### Effects

- ***Behind the scenes:***
  - Set country flag *"edict_masters_writings_diplomacy"*

### Flags set

`edict_masters_writings_diplomacy`

## Flags set by this event

`edict_masters_writings_diplomacy`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
