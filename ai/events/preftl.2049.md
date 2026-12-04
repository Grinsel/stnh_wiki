# Changing Circumstances

- **Type:** Event
- **ID:** `preftl.2049`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2049](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2049)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `preftl` (faction: generic, category: misc, 111 events)
- **Title:** Changing Circumstances (text key `preftl.2049.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `target`
- **Picture:** `GFX_evt_ongoing_disaster` ([image](https://www.stnewhorizons.org/pictures/ongoing_disaster.webp))
- **Source file:** `first_contact_dlc_situation_events.txt`

## Description

The swiftly changing circumstances on \[Target.GetName\] have made it impossible for us to continue monitoring the ongoing plague. For the time being, all research research projects on the planet must be shelved.

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - **Not:** Country flag *"apocalypse_now"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Target:**
  - **Observation Outpost:**
    - Set Event Locked: **no**

## Options (1)

1. Acknowledged.

## Option 1 of 1: Acknowledged.

Button text key: `ACKNOWLEDGED`

## After Effects

Executed after the player has picked an option (whichever it is):

- Destroy Situation: This
- **Target:**
  - Remove planet flag *"has_on_going_observation_situation"*

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
