# Embassy Bombing

- **Type:** Event
- **ID:** `STH_vulcan_story.1000`
- **Listed in:** [Events > STH_vulcan_story](https://www.stnewhorizons.org/ai/events/groups/sth-vulcan-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_story&selectedEvent=STH_vulcan_story.1000](https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_story&selectedEvent=STH_vulcan_story.1000)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_vulcan_story` (faction: vulcan, category: story, 70 events)
- **Title:** Embassy Bombing (text key `STH_vulcan_story.1000.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_earthEmbassyBomb1` ([image](https://www.stnewhorizons.org/pictures/earthEmbassyBomb1.webp))
- **Source file:** `STH_vulcan_story_events.txt`

## Description

The \[earthCountry.GetName\] embassy on \[Root.Capital.GetName\] has been the target of a successful terrorist attack. Several hundred \[Root.GetSpeciesName\] and \[earthCountry.GetSpeciesName\] casualties have been reported.

Domestic violence is almost unheard of on \[Root.Capital.GetName\] and no group has yet claimed responsibility. However, many in the Intelligence service believe the bombing to be the work of the Syrrannite movement, a group dissatisfied with the current administration's foreign policy.

## Trigger Conditions

The event can only fire if:

- Is Tng Era: **no**
- **For any relation where:**
  - Country flag *"united_earth"* is set
  - **Not:** Country flag *"xindi_crisis"* is set
- Country flag *"vulcan_high_command"* is set
- **None of these:**
  - Country flag *"pjem_crisis"* is set
  - Country flag *"earthEmbassyBombed"* is set
  - Country flag *"klingon_empire"* is set
- Years passed: more than 5
- Years passed: fewer than 15
- **None of the following:**
  - **For any country where:**
    - **For any subject where:**
      - Country flag *"united_earth"* is set
    - **For any subject where:**
      - Country flag *"vulcan_high_command"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"earthEmbassyBombed"*
- Set country flag *"syrrannite_crisis"* (5000 days)
- **Pick a random country:**
  - **Where:**
    - Country flag *"united_earth"* is set
  - Remember this as target *"earthCountry"*

## Options (1)

1. Most illogical.

## Option 1 of 1: Most illogical.

Button text key: `STH_vulcan_story.1000.a`

### Effects

- ***Behind the scenes:***
  - **Target "earthCountry":**
    - Trigger event [STH_vulcan_story.1001](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1001.md) after 2 days (random delay up to 3 days)
  - **Every Relation:**
    - **Where:**
      - **None of these:**
        - Is the same as Target "earthCountry"
        - Is the same as The root scope
      - Has communications with The root scope
      - Has communications with Target "earthCountry"
    - Trigger event [STH_vulcan_story.1002](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1002.md) after 2 days (random delay up to 3 days)

### Triggers events

- [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1001.md) (`STH_vulcan_story.1001`)
- [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1002.md) (`STH_vulcan_story.1002`)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_yearly_pulse_country`

## Triggers (2)

Events this event fires:

- [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1001.md) (`STH_vulcan_story.1001`) - from option 1
- [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1002.md) (`STH_vulcan_story.1002`) - from option 1

## Event Chain

Part of a chain of 49 events linked by triggering. Chain start: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1000.md) (`STH_vulcan_story.1000`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1000.md) (`STH_vulcan_story.1000`) <- **this event**
- depth 1: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1001.md) (`STH_vulcan_story.1001`)
- depth 1: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1002.md) (`STH_vulcan_story.1002`)
- depth 2: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1003.md) (`STH_vulcan_story.1003`)
- depth 2: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1050.md) (`STH_vulcan_story.1050`)
- depth 3: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1004.md) (`STH_vulcan_story.1004`)
- depth 3: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1034.md) (`STH_vulcan_story.1034`)
- depth 3: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1035.md) (`STH_vulcan_story.1035`)
- depth 3: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1051.md) (`STH_vulcan_story.1051`)
- depth 3: [Syrrannite Protests](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1052.md) (`STH_vulcan_story.1052`)
- depth 3: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1060.md) (`STH_vulcan_story.1060`)
- depth 3: [The Forge](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1061.md) (`STH_vulcan_story.1061`)
- depth 4: [Syrrannite Protests](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1053.md) (`STH_vulcan_story.1053`)
- depth 4: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1062.md) (`STH_vulcan_story.1062`)
- depth 4: [The Forge](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1063.md) (`STH_vulcan_story.1063`)
- depth 5: [Syrrannite Protests](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1054.md) (`STH_vulcan_story.1054`)
- depth 5: [Syrrannite Protests](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1055.md) (`STH_vulcan_story.1055`)
- depth 5: [The Forge](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1064.md) (`STH_vulcan_story.1064`)
- depth 6: [Syrrannite Protests](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1056.md) (`STH_vulcan_story.1056`)
- depth 7: [Civil War](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1022.md) (`STH_vulcan_story.1022`)
- depth 7: [Civil Reconciliation](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1024.md) (`STH_vulcan_story.1024`)
- depth 7: [\[Root.GetSpeciesName\] Reformation](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1026.md) (`STH_vulcan_story.1026`)
- depth 8: [\[From.GetSpeciesName\] Civil War](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1023.md) (`STH_vulcan_story.1023`)
- depth 8: [\[From.GetSpeciesName\] Civil Reconciliation](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1025.md) (`STH_vulcan_story.1025`)
- depth 8: [\[From.GetSpeciesName\] Reformation](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1027.md) (`STH_vulcan_story.1027`)
- depth 4: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1006.md) (`STH_vulcan_story.1006`)
- depth 4: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1038.md) (`STH_vulcan_story.1038`)
- depth 5: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1005.md) (`STH_vulcan_story.1005`)
- depth 6: [The Forge](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1007.md) (`STH_vulcan_story.1007`)
- depth 7: [The Forge](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1008.md) (`STH_vulcan_story.1008`)
- depth 8: [The Forge](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1009.md) (`STH_vulcan_story.1009`)
- depth 8: [Kir'Shara](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1029.md) (`STH_vulcan_story.1029`)
- depth 8: [Syrrannite Protests](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1021.md) (`STH_vulcan_story.1021`)
- depth 9: [The Forge](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1010.md) (`STH_vulcan_story.1010`)
- depth 9: [The Forge](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1012.md) (`STH_vulcan_story.1012`)
- depth 9: [Kir'Shara](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1017.md) (`STH_vulcan_story.1017`)
- depth 9: [Syrrannite Protests](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1020.md) (`STH_vulcan_story.1020`)
- depth 10: [The Forge](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1011.md) (`STH_vulcan_story.1011`)
- depth 10: [Kir'Shara](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1013.md) (`STH_vulcan_story.1013`)
- depth 10: [Kir'Shara](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1016.md) (`STH_vulcan_story.1016`)
- depth 10: [Kir'Shara](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1018.md) (`STH_vulcan_story.1018`)
- depth 10: [Kir'Shara](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1019.md) (`STH_vulcan_story.1019`)
- depth 10: [Kir'Shara](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1028.md) (`STH_vulcan_story.1028`)
- depth 10: [Destroyed Shuttle](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1031.md) (`STH_vulcan_story.1031`)
- depth 11: [Kir'Shara](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1014.md) (`STH_vulcan_story.1014`)
- depth 11: [Destroyed Shuttle](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1030.md) (`STH_vulcan_story.1030`)
- depth 11: [Disabled Shuttle](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1032.md) (`STH_vulcan_story.1032`)
- depth 11: [Kir'Shara](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1015.md) (`STH_vulcan_story.1015`)
- depth 12: [Disabled Shuttle](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1033.md) (`STH_vulcan_story.1033`)

## Flags set by this event

`earthEmbassyBombed`, `syrrannite_crisis`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
