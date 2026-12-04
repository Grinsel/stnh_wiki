# Suspicious Minds

- **Type:** Event
- **ID:** `preftl.2125`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2125](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2125)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `preftl` (faction: generic, category: misc, 111 events)
- **Title:** Suspicious Minds (text key `preftl.2125.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `target`
- **Picture:** `GFX_evt_microscopic_life` ([image](https://www.stnewhorizons.org/pictures/microscopic_life.webp))
- **Source file:** `first_contact_dlc_situation_events.txt`

## Description

Our agents on \[Target.GetName\] have introduced the modified virus to the planet's water system. Initial reports indicate a marked reduction in the processing power of the nodal consciousness.

Unfortunately, our efforts have not gone unnoticed: some of the inhabitants are beginning to whisper about 'outside' influences.

## Trigger Conditions

The event can only fire if:

- **Not:** Has Situation Flag: Suspicious Minds

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `UNDERSTOOD`

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Society Research
    - `value = 12`
    - `min = 250`
    - `max = 100000`
- **Target -> The owner:**
  - +15 Add Awareness

## After Effects

Executed after the player has picked an option (whichever it is):

- Set Situation Flag: Suspicious Minds

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
