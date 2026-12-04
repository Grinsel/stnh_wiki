# Organic Idyll

- **Type:** Event
- **ID:** `preftl.2130`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2130](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2130)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `preftl` (faction: generic, category: misc, 111 events)
- **Title:** Organic Idyll (text key `preftl.2130.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `target`
- **Picture:** `GFX_evt_desert` ([image](https://www.stnewhorizons.org/pictures/desert_planet.webp))
- **Source file:** `first_contact_dlc_situation_events.txt`

## Description

Interface with the nodal consciousness on \[Target.GetName\] is reaching a saturation point. All bureaucratic decisions have been delegated to the organic hive mind, and the results are nothing short of spectacular.

The planet's economy is booming, and the people have achieved a standard of life that would have been unthinkable even a generation ago.

## Trigger Conditions

The event can only fire if:

- **Not:** Has Situation Flag: Organic Idyll

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Set country flag *"society_insights"*

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `EXCELLENT`

### Effects

- **The owner:**
  - **Add Observation Insight Effect:**
    - +1 VALUE
    - OUTPOST: Root.Target.Observation Outpost
  - **Gain monthly resources (scaled):**
    - Resource: Society Research
    - `value = 12`
    - `min = 250`
    - `max = 100000`
- **Target -> The owner:**
  - +10 Add Awareness

## After Effects

Executed after the player has picked an option (whichever it is):

- Set Situation Flag: Organic Idyll

## Flags set by this event

`society_insights`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
