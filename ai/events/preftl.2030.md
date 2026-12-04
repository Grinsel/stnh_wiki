# Ragged Flags

- **Type:** Event
- **ID:** `preftl.2030`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2030](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2030)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `preftl` (faction: generic, category: misc, 111 events)
- **Title:** Ragged Flags (text key `preftl.2030.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `target`
- **Picture:** `GFX_evt_open_revolt` ([image](https://www.stnewhorizons.org/pictures/open_revolt.webp))
- **Source file:** `first_contact_dlc_situation_events.txt`

## Description

On \[Target.GetName\], the exhausted population, starving, sick, half-mad with grief and endless war, staggers towards an uncertain future.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Set country flag *"lords_of_the_battlefield"*
  - Remove country flag *"rise_of_warlords"*
  - Set country flag *"society_insights"*

## Options (1)

1. Unfortunate.

## Option 1 of 1: Unfortunate.

Button text key: `UNFORTUNATE`

### Effects

- **Target -> The owner -> The capital planet:**
  - +30 Add Planet Devastation
  - Apply modifier **"Ragged Flags"**
- **The owner:**
  - **Add Observation Insight Effect:**
    - +10 VALUE
    - OUTPOST: Root.Target.Observation Outpost
  - **Gain monthly resources (scaled):**
    - Resource: Society Research
    - `value = 18`
    - `min = 350`
    - `max = 100000`

## Flags set by this event

`lords_of_the_battlefield`, `society_insights`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
