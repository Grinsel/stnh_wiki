# The Power of Faith

- **Type:** Event
- **ID:** `preftl.2021`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2021](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2021)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `preftl` (faction: generic, category: misc, 111 events)
- **Title:** The Power of Faith (text key `preftl.2021.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `target`
- **Picture:** `GFX_evt_night_raid` ([image](https://www.stnewhorizons.org/pictures/night_raid.webp))
- **Source file:** `first_contact_dlc_situation_events.txt`

## Description

Word continues to spread of the 'demons' at work on \[Target.GetName\]. Fanatics have descended on our healthcare providers, clamoring for \[Root.GetBloodType\]. Continuing to help while concealing our true nature will require a significant investment of resources.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Remove country flag *"demonic_invaders"*
  - Set country flag *"society_insights"*
  - **Set Predictive Observation Insight:**
    - +10 VALUE

## Options (2)

1. Secrecy is paramount.
2. Tell them the truth.

## Option 1 of 2: Secrecy is paramount.

Button text key: `preftl.2020.a`

### Effects

- **The owner:**
  - Large Fixed Energy Cost: **yes**
  - **Add Observation Insight Effect:**
    - +10 VALUE
    - OUTPOST: Root.Target.Observation Outpost
  - **Gain monthly resources (scaled):**
    - Resource: Society Research
    - `value = 18`
    - `min = 350`
    - `max = 100000`
  - Set country flag *"power_of_faith"*

### Flags set

`power_of_faith`

## Option 2 of 2: Tell them the truth.

Button text key: `preftl.2020.b`

### Effects

- **The owner:**
  - **Add Observation Insight Effect:**
    - +10 VALUE
    - OUTPOST: Root.Target.Observation Outpost
  - Set country flag *"eyes_wide_open"*

### Flags set

`eyes_wide_open`

## Flags set by this event

`eyes_wide_open`, `power_of_faith`, `society_insights`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
