# Khitomer: Arrived too late

- **Type:** Event
- **ID:** `STH_klingon_story.2005`
- **Listed in:** [Events > STH_klingon_story](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.2005](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.2005)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_story` (faction: klingon, category: story, 88 events)
- **Title:** Khitomer: Arrived too late (text key `STH_klingon_story.2005.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_space_debris` ([image](https://www.stnewhorizons.org/pictures/space_debris.webp))
- **Source file:** `STH_klingon_story_events.txt`

## Description

\[Root.GetRulerTitle\] \[Root.GetRulerName\] the aid from our so called allies arrived too late to ward off the attack against the planet, Early indications show widespread devastation and loss of life. Efforts to rebuild the colony could take many years and many in the medical division do not believe that we can help those in immediate peril without inviting the orbiting rescue fleet the chance to prove their worth.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Set country flag *"khitomer_attack_damage_done"*
- **Target "rescueCountry":**
  - Set country flag *"khitomer_attack_damage_done"*
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Khitomer Planet
  - +80 Add Planet Devastation
  - Apply modifier **"Terrorist Attacks"** for 1400 days

## Options (2)

1. Our pride shall not end lives.
2. We are Klingons, we need no one else.

## Option 1 of 2: Our pride shall not end lives.

Button text key: `STH_klingon_story.2005.a`

### Effects

- *Log: "STH_klingon_story.2005 - Khitomer - KDF Accepts Aid"*
- Medium Fixed Influence Reward: **yes**
- **Every Relation:**
  - **Where:**
    - **None of these:**
      - Is the same as Target "rescueCountry"
      - Is the same as The root scope
    - Has communications with The root scope
    - Has communications with Target "rescueCountry"
  - **Target "rescueCountry":**
    - Trigger event [STH_klingon_story.2006](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2006.md) after 2 days (random delay up to 3 days)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 90`

### Triggers events

- [Khitomer: Arrived too late](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2006.md) (`STH_klingon_story.2006`)

## Option 2 of 2: We are Klingons, we need no one else.

Button text key: `STH_klingon_story.2005.b`

### Effects

- Gain Influence +500, Unity +50
- *Log: "STH_klingon_story.2005 - Khitomer - KDF refuses Aid"*
- **Every Relation:**
  - **Where:**
    - **None of these:**
      - Is the same as Target "rescueCountry"
      - Is the same as The root scope
    - Has communications with The root scope
    - Has communications with Target "rescueCountry"
  - **Target "rescueCountry":**
    - Trigger event [STH_klingon_story.2007](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2007.md) after 2 days (random delay up to 3 days)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

### Triggers events

- [Khitomer: Arrived too late](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2007.md) (`STH_klingon_story.2007`)

## Triggers (2)

Events this event fires:

- [Khitomer: Arrived too late](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2006.md) (`STH_klingon_story.2006`) - from option 1
- [Khitomer: Arrived too late](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2007.md) (`STH_klingon_story.2007`) - from option 2

## Event Chain

Part of a chain of 8 events linked by triggering. Chain start: [Khitomer System under attack](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2000.md) (`STH_klingon_story.2000`); this event is at depth 4.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Khitomer System under attack](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2000.md) (`STH_klingon_story.2000`)
- depth 1: [Khitomer System under attack](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2001.md) (`STH_klingon_story.2001`)
- depth 1: [Khitomer System under attack](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2002.md) (`STH_klingon_story.2002`)
- depth 2: [Devastating Attack in Khitomer System](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2003.md) (`STH_klingon_story.2003`)
- depth 3: [Klingons call for aid](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2004.md) (`STH_klingon_story.2004`)
- depth 3: [Khitomer: Arrived too late](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2007.md) (`STH_klingon_story.2007`)
- depth 4: [Khitomer: Arrived too late](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2005.md) (`STH_klingon_story.2005`) <- **this event**
- depth 5: [Khitomer: Arrived too late](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2006.md) (`STH_klingon_story.2006`)

## Flags set by this event

`khitomer_attack_damage_done`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
