# Flight of the Raven

- **Type:** Event
- **ID:** `STH_borg_story.311`
- **Listed in:** [Events > STH_borg_story](https://www.stnewhorizons.org/ai/events/groups/sth-borg-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.311](https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.311)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_borg_story` (faction: borg, category: story, 102 events)
- **Title:** Flight of the Raven (text key `STH_borg_story.311.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_raven_class` ([image](https://www.stnewhorizons.org/pictures/raven_class.webp))
- **Source file:** `STH_borg_story_events.txt`

## Description

Scientific Report - USS Raven

Hopefully the Federation Science Council is receiving this report, we have picked up the location of one of these ships, a massive cube-shaped vessel on an unimaginable scale. We have managed to avoid detection using bio-dampeners and shield modulators, the cube is heading off again and we aim to follow, we shall submit are next report as soon as we can... Annika one minute sweetheart, mummy is just recording an update... Dr Hansen Out.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The fleet:**
  - **The leader:**
    - Remember this as target *"raven_leader"*
- **The owner:**
  - **Random Controlled Planet:**
    - **Where:**
      - Is not a colony
      - **Not:** Planet flag *"raven_destination_1"* is set
    - Set planet flag *"raven_destination_2"*
    - Remember this as target *"raven_destination_2"*

## Options (1)

1. Continue the mission.

## Option 1 of 1: Continue the mission.

Button text key: `STH_borg_story.311.a`

### Effects

- **Enable special project:**
  - Name: Follow Cybernetic Lifeforms
  - Location: Event Target:Raven Destination 2
- **The owner:**
  - **Add Stored Research:**
    - Type: Engineering
    - `amount = 300`
  - **Add Stored Research:**
    - Type: Physics
    - `amount = 300`
  - **If the following is true:**
    - **For any relation where:**
      - Country flag *"the_borg_collective"* is set
  - **Then do:**
    - **Add Intel Report:**
      - Category: Technology
      - +1 Level
      - `days = 900`
      - Who: Event Target:BorgCollective
    - **Add Intel Report:**
      - Category: Military
      - +1 Level
      - `days = 900`
      - Who: Event Target:BorgCollective
    - Gain 10 intel on Target "borgCollective"
  - **Otherwise:**
    - **Add Stored Research:**
      - Type: Engineering
      - `amount = 400`
    - **Add Stored Research:**
      - Type: Physics
      - `amount = 400`
    - **Add Stored Research:**
      - Type: Society
      - `amount = 400`
    - Gain 10 intel on Target "borgCollective"

## Flags set by this event

`raven_destination_2`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
