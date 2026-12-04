# Overwhelming Demand

- **Type:** Event
- **ID:** `preftl.2020`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2020](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2020)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `preftl` (faction: generic, category: misc, 111 events)
- **Title:** Overwhelming Demand (text key `preftl.2020.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `target`
- **Picture:** `GFX_evt_ongoing_disaster` ([image](https://www.stnewhorizons.org/pictures/ongoing_disaster.webp))
- **Source file:** `first_contact_dlc_situation_events.txt`

## Description

Word continues to spread of the miraculous 'angels' at work on \[Target.GetName\]. Refugees have descended on our healthcare providers, clamoring for aid. Continuing to help while concealing our true nature will require a significant investment of resources.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Remove country flag *"angels_of_mercy"*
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
    - `value = 12`
    - `min = 250`
    - `max = 100000`
  - Set country flag *"overwhelming_demand"*

### Flags set

`overwhelming_demand`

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

`eyes_wide_open`, `overwhelming_demand`, `society_insights`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
