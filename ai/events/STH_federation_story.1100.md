# Soul of Alar

- **Type:** Event
- **ID:** `STH_federation_story.1100`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1100](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1100)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** Soul of Alar (text key `STH_federation_story.1100.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_skorrJihad1` ([image](https://www.stnewhorizons.org/pictures/skorrJihad1.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

Rumours of civil unrest have reached us from the highly advanced yet reclusive Kingdom of Skorr.

So far no further information is available, though given the technological superiority the Kingdom demonstrates over the more involved powers in the galaxy we must remain cautious to all possibilities.

## Trigger Conditions

The event can only fire if:

- Are Story Events Allowed: **yes**
- Country flag *"united_federation_of_planets"* is set
- **None of these:**
  - Country flag *"skorr_jihad_crisis"* is set
  - Country flag *"original_series_era_crisis_ongoing"* is set
- Country type is **Fail text**
- Original Series Era: **yes**
- Set variable *"original_series_era_crisis"* = \[object Object\]

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
check_variable = {
    which = original_series_era_crisis
    value < 2
}
```

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"skorr_jihad_crisis"*
- Set country flag *"original_series_era_crisis_ongoing"* (2400 days)
- **Create a new species:**
  - Name: Skorr
  - Class: Avian
  - Portrait: Skorr
  - **Traits:**
    - Ideal Planet Class: Class M (Arid)
- **Create a new country:**
  - Name: Kingdom Of Skorr
  - Ship Prefix: SV
  - Type: Skorr
  - Auto Delete: **no**
  - Species: Last Created Species
  - **Flag:**
    - **Icon:**
      - Category: Zoological
      - File: Flag Zoological 8.Dds
    - **Background:**
      - Category: Backgrounds
      - File: Circle.Dds
    - **Colors:**
      - customcolor1658
      - customcolor611
      - null
      - null
  - **Ethos:**
    - Ethic: Pacifist
- **The newly created country:**
  - Set country flag *"kingdom_of_skorr"*
  - Remember this as target *"kingdom_of_skorr"*
  - **Set Faction Hostility:**
    - Become hostile towards no
- **Randomly choose one of:**
  - **75:**
    - Set variable *"original_series_era_crisis"* = 2
  - **25:**
    - Set variable *"original_series_era_crisis"* = 1

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_federation_story.1100.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_federation_story.1101](https://www.stnewhorizons.org/ai/events/STH_federation_story.1101.md) after 28 days (random delay up to 7 days)
- Set global flag *"skorr_jihad_crisis_start"*

### Triggers events

- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1101.md) (`STH_federation_story.1101`)

### Flags set

`skorr_jihad_crisis_start`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_bi_yearly_pulse_country`

## Triggers (1)

Events this event fires:

- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1101.md) (`STH_federation_story.1101`) - from option 1

## Event Chain

Part of a chain of 47 events linked by triggering. Chain start: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1100.md) (`STH_federation_story.1100`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1100.md) (`STH_federation_story.1100`) <- **this event**
- depth 1: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1101.md) (`STH_federation_story.1101`)
- depth 2: [TChar's Jihad](https://www.stnewhorizons.org/ai/events/STH_federation_story.1144.md) (`STH_federation_story.1144`)
- depth 3: [`STH_federation_story.1145`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1145.md)
- depth 3: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1134.md) (`STH_federation_story.1134`)
- depth 3: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1139.md) (`STH_federation_story.1139`)
- depth 3: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1142.md) (`STH_federation_story.1142`)
- depth 4: [`STH_federation_story.1146`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1146.md)
- depth 4: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1130.md) (`STH_federation_story.1130`)
- depth 4: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1135.md) (`STH_federation_story.1135`)
- depth 4: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1140.md) (`STH_federation_story.1140`)
- depth 5: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1123.md) (`STH_federation_story.1123`)
- depth 5: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1126.md) (`STH_federation_story.1126`)
- depth 5: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1124.md) (`STH_federation_story.1124`)
- depth 5: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1127.md) (`STH_federation_story.1127`)
- depth 5: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1125.md) (`STH_federation_story.1125`)
- depth 5: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1129.md) (`STH_federation_story.1129`)
- depth 5: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1128.md) (`STH_federation_story.1128`)
- depth 5: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1131.md) (`STH_federation_story.1131`)
- depth 5: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1132.md) (`STH_federation_story.1132`)
- depth 5: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1133.md) (`STH_federation_story.1133`)
- depth 5: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1136.md) (`STH_federation_story.1136`)
- depth 5: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1137.md) (`STH_federation_story.1137`)
- depth 5: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1138.md) (`STH_federation_story.1138`)
- depth 5: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1141.md) (`STH_federation_story.1141`)
- depth 6: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1122.md) (`STH_federation_story.1122`)
- depth 6: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1143.md) (`STH_federation_story.1143`)
- depth 7: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1118.md) (`STH_federation_story.1118`)
- depth 7: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1120.md) (`STH_federation_story.1120`)
- depth 7: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1119.md) (`STH_federation_story.1119`)
- depth 7: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1121.md) (`STH_federation_story.1121`)
- depth 8: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1117.md) (`STH_federation_story.1117`)
- depth 9: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1115.md) (`STH_federation_story.1115`)
- depth 9: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1110.md) (`STH_federation_story.1110`)
- depth 9: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1111.md) (`STH_federation_story.1111`)
- depth 9: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1116.md) (`STH_federation_story.1116`)
- depth 9: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1112.md) (`STH_federation_story.1112`)
- depth 9: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1114.md) (`STH_federation_story.1114`)
- depth 9: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1113.md) (`STH_federation_story.1113`)
- depth 10: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1109.md) (`STH_federation_story.1109`)
- depth 11: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1107.md) (`STH_federation_story.1107`)
- depth 11: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1108.md) (`STH_federation_story.1108`)
- depth 11: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1104.md) (`STH_federation_story.1104`)
- depth 11: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1105.md) (`STH_federation_story.1105`)
- depth 11: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1106.md) (`STH_federation_story.1106`)
- depth 12: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1103.md) (`STH_federation_story.1103`)
- depth 13: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1102.md) (`STH_federation_story.1102`)

## Flags set by this event

`kingdom_of_skorr`, `original_series_era_crisis_ongoing`, `skorr_jihad_crisis`, `skorr_jihad_crisis_start`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
