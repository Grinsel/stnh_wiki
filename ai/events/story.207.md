# Crystals Pacified

- **Type:** Event
- **ID:** `story.207`
- **Listed in:** [Events > story](https://www.stnewhorizons.org/ai/events/groups/story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=story&selectedEvent=story.207](https://www.stnewhorizons.org/events.html?namespace=story&selectedEvent=story.207)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `story` (faction: generic, category: story, 28 events)
- **Title:** Crystals Pacified (text key `story.207.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from`
- **Picture:** `GFX_evt_fleet_evil` ([image](https://www.stnewhorizons.org/pictures/fleet_evil.webp))
- **Source file:** `story_events.txt`

## Description

The Crystalline Entities seem to resonate in response to something; one of their few interactions with their environment. The exact nature and possible wider purpose of this emitted waveform has yet to be ascertained, but for now our ships can approximate it using radio pings, essentially camouflaging themselves as fellow Crystals.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"crystal_nonhostile_approach"*
- **For every country:**
  - **Where:**
    - Country type is **Crystal**
  - **Set Faction Hostility:**
    - Become hostile towards no
    - Set Friendly: **yes**
    - **Target:** root

## Options (1)

1. Resonant.

## Option 1 of 1: Resonant.

Button text key: `story.207.a`

**Tooltip:** *Crystalline Pacification modifier added, giving the following effects: Crystalline Entity fleets are rendered non-hostile* (key `story.207.a.tooltip`)

### Effects

- ***Behind the scenes:***
  - Apply modifier **"Crystalline Pacification"** for -1 days

## Flags set by this event

`crystal_nonhostile_approach`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
