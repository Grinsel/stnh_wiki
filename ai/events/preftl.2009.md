# Demonic Invaders

- **Type:** Event
- **ID:** `preftl.2009`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2009](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2009)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `preftl` (faction: generic, category: misc, 111 events)
- **Title:** Demonic Invaders (text key `preftl.2009.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `target`
- **Picture:** `GFX_evt_gunrunning` ([image](https://www.stnewhorizons.org/pictures/gunrunning.webp))
- **Source file:** `first_contact_dlc_situation_events.txt`

## Description

Our work to contain the spread of the plague on \[Target.GetName\] is attracting attention: the local population has begun to speak of 'demons', unholy beings who have appeared among them to combat the disease using profane magic.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Set country flag *"demonic_invaders"*
  - Set country flag *"society_insights"*
  - **Set Predictive Observation Insight:**
    - +10 VALUE

## Options (1)

1. Something like this was bound to happen.

## Option 1 of 1: Something like this was bound to happen.

Button text key: `preftl.2008.a`

### Effects

- **The owner:**
  - **Add Observation Insight Effect:**
    - +10 VALUE
    - OUTPOST: Root.Target.Observation Outpost
  - **Gain monthly resources (scaled):**
    - Resource: Society Research
    - `value = 12`
    - `min = 250`
    - `max = 100000`

## Flags set by this event

`demonic_invaders`, `society_insights`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
