# Special Project Completed

- **Type:** Event
- **ID:** `anomaly.2541`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.2541](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.2541)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Special Project Completed (text key `PROJECT_COMPLETE`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROMFROMFROM`
- **Picture:** `GFX_evt_ancient_records` ([image](https://www.stnewhorizons.org/pictures/ancient_records.webp))
- **Source file:** `anomaly_events_1.txt`

## Description

\[Owner.GetScientistCapital\] \[Root.GetLeaderName\] has managed to partially translate the alien mural discovered on \[From.From.GetName\]. It is a memorial for an extinct alien race that once maintained a small interstellar empire in this region of the galaxy. They were apparently exterminated by the creators of the mural, a fact that they seem to regret.

Given that the mural has been dated to be in excess of 300 million years old, it is likely that its creators are also extinct by now. Perhaps most interesting of all is the material that the mural was made of - despite its age, it is in remarkably good condition.

## Options (1)

1. Amazing.

## Option 1 of 1: Amazing.

Button text key: `AMAZING`

### Effects

- **The leader:**
  - +200 Add Experience
- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Engineering Research
    - `value = 12`
    - `min = 250`
    - `max = 100000`
  - **Give Specimen:**
    - Key: Index of Knowledge
    - Origin: Translate Alien Mural

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
