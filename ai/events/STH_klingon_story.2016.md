# Khitomer defended

- **Type:** Event
- **ID:** `STH_klingon_story.2016`
- **Listed in:** [Events > STH_klingon_story](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.2016](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.2016)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_story` (faction: klingon, category: story, 88 events)
- **Title:** Khitomer defended (text key `STH_klingon_story.2016.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_burning_settlement` ([image](https://www.stnewhorizons.org/pictures/burning_settlement.webp))
- **Source file:** `STH_klingon_story_events.txt`

## Description

\[rescueCountry.GetLeaderName\] All Tal Shiar forces have been defeated, as expected they have left no trace of evidence that the ships originated from Romulus and no prisoners were taken during the assault, many voices from within are urging us to condemn the sneak attack and publicly blame the Romulans. Additionally we have received word from Q'ono'S that they would welcome an away team down the main colony to help look for survivors.

## Options (2)

1. Condemn the Romulans and provide help.
2. Provide help only.

## Option 1 of 2: Condemn the Romulans and provide help.

Button text key: `STH_klingon_story.2016.a`

### Effects

- **The owner:**
  - Large Fixed Influence Reward: **yes**
- **Target "rescueCountry":**
  - Trigger event [STH_klingon_story.2018](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2018.md) after 7 days
  - Apply opinion modifier *"opinion_very_concerned"* towards Target "romulan star empire"
  - Set country flag *"country_betrayer"* (720 days)
- **Target "romulan star empire":**
  - Apply opinion modifier *"opinion_outraged"* towards Target "rescueCountry"
  - Set country flag *"country_betrayed"* (720 days)
- **Target "klingon empire":**
  - Apply opinion modifier *"opinion_concerned"* towards Target "romulan star empire"

### Triggers events

- [Send a team to Khitomer](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2018.md) (`STH_klingon_story.2018`)

### Flags set

`country_betrayed`, `country_betrayer`

## Option 2 of 2: Provide help only.

Button text key: `STH_klingon_story.2016.b`

### Effects

- **The owner:**
  - Gain Influence -10
- **Target "klingon empire":**
  - Apply opinion modifier *"opinion_concerned"* towards Target "rescueCountry"
- **Target "rescueCountry":**
  - Trigger event [STH_klingon_story.2018](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2018.md) after 7 days

### Triggers events

- [Send a team to Khitomer](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2018.md) (`STH_klingon_story.2018`)

## Triggered By (1)

Events that fire this event:

- [Khitomer defended](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2015.md) (`STH_klingon_story.2015`) - via option 1 "Allow Aid."

## Triggers (1)

Events this event fires:

- [Send a team to Khitomer](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2018.md) (`STH_klingon_story.2018`) - from option 1, option 2

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [`STH_klingon_story.2010`](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2010.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_klingon_story.2010`](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2010.md)
- depth 1: [Khitomer defended](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2015.md) (`STH_klingon_story.2015`)
- depth 2: [Khitomer defended](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2016.md) (`STH_klingon_story.2016`) <- **this event**
- depth 2: [Khitomer defended](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2017.md) (`STH_klingon_story.2017`)
- depth 3: [Send a team to Khitomer](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2018.md) (`STH_klingon_story.2018`)

## Flags set by this event

`country_betrayed`, `country_betrayer`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
