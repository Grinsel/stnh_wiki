# Alternate Agenda

- **Type:** Event
- **ID:** `preftl.2145`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2145](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2145)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `preftl` (faction: generic, category: misc, 111 events)
- **Title:** Alternate Agenda (text key `preftl.2145.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `target`
- **Picture:** `GFX_evt_alien_nature` ([image](https://www.stnewhorizons.org/pictures/alien_nature.webp))
- **Source file:** `first_contact_dlc_situation_events.txt`

## Description

Our work to promote the Singularity on \[Target.GetName\] is already paying dividends.

By now, the planet is almost entirely networked, with much of the day-to-day decision-making given over to the nodal consciousness. However, in an effort to 'streamline' processes, certain basic amenities have been eliminated, and it is growing increasingly clear to the planet's people that their molluscoid machine may have its own designs.

## Trigger Conditions

The event can only fire if:

- **Not:** Has Situation Flag: Alternate Agenda

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Set country flag *"engineering_insights"*

## Options (1)

1. It was inevitable.

## Option 1 of 1: It was inevitable.

Button text key: `preftl.2145.a`

### Effects

- **The owner:**
  - **Add Observation Insight Effect:**
    - +1 VALUE
    - OUTPOST: Root.Target.Observation Outpost
  - **Gain monthly resources (scaled):**
    - Resource: Engineering Research
    - `value = 18`
    - `min = 350`
    - `max = 100000`
- **Target:**
  - Apply modifier **"Austerity Plan"**

## After Effects

Executed after the player has picked an option (whichever it is):

- Set Situation Flag: Alternate Agenda

## Flags set by this event

`engineering_insights`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
