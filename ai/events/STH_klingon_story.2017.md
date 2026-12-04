# Khitomer defended

- **Type:** Event
- **ID:** `STH_klingon_story.2017`
- **Listed in:** [Events > STH_klingon_story](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.2017](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.2017)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_story` (faction: klingon, category: story, 88 events)
- **Title:** Khitomer defended (text key `STH_klingon_story.2017.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_burning_settlement` ([image](https://www.stnewhorizons.org/pictures/burning_settlement.webp))
- **Source file:** `STH_klingon_story_events.txt`

## Description

\[rescueCountry.GetLeaderName\] All Tal Shiar forces have been defeated, as expected they have left no trace of evidence that the ships originated from Romulus and no prisoners were taken during the assault, many voices from within are urging us to condemn the sneak attack and publicly blame the Romulans. In true Klingon fashion their homeworld has declined any further interference from outside forces and we have been asked to leave their space quickly. It appears we have done all we can here.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Khitomer Planet
  - Remember this as target *"khitomer_planet"*

## Options (2)

1. Condemn the Romulans and leave.
2. Provide help only.

## Option 1 of 2: Condemn the Romulans and leave.

Button text key: `STH_klingon_story.2017.a`

### Effects

- **The owner:**
  - Large Fixed Influence Reward: **yes**
- **Target "rescueCountry":**
  - Apply opinion modifier *"opinion_very_concerned"* towards Target "romulan star empire"
- **Target "romulan star empire":**
  - Huge Plus Fixed Engineering Reward: **yes**
  - Apply opinion modifier *"opinion_outraged"* towards Target "rescueCountry"
- **Target "klingon empire":**
  - Apply opinion modifier *"opinion_outraged"* towards Target "romulan star empire"

## Option 2 of 2: Provide help only.

Button text key: `STH_klingon_story.2016.b`

### Effects

- **The owner:**
  - Gain Influence -10
- **Target "klingon empire":**
  - Apply opinion modifier *"opinion_concerned"* towards Target "rescueCountry"

## Triggered By (1)

Events that fire this event:

- [Khitomer defended](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2015.md) (`STH_klingon_story.2015`) - via option 2 "Refuse."

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [`STH_klingon_story.2010`](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2010.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_klingon_story.2010`](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2010.md)
- depth 1: [Khitomer defended](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2015.md) (`STH_klingon_story.2015`)
- depth 2: [Khitomer defended](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2016.md) (`STH_klingon_story.2016`)
- depth 2: [Khitomer defended](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2017.md) (`STH_klingon_story.2017`) <- **this event**
- depth 3: [Send a team to Khitomer](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2018.md) (`STH_klingon_story.2018`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
