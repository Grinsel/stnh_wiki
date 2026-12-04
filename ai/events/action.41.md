# Regroup

- **Type:** Event
- **ID:** `action.41`
- **Listed in:** [Events > action](https://www.stnewhorizons.org/ai/events/groups/action.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.41](https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.41)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `action` (faction: generic, category: misc, 78 events)
- **Title:** Regroup (text key `action.41.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_federation_fleet` ([image](https://www.stnewhorizons.org/pictures/federation_fleet.webp))
- **Source file:** `on_action_events.txt`

## Description

No text of its own (the text is chosen inside the condition below).

**Condition** (this text is used if):

- The \[From.GetName\] began while you had fleets inside your new enemies' borders.
- **Hidden:From:**
  - **Success Text:**
    - A fleet has gone Missing In Action so that it can regroup inside friendly territory.
    - **War Begun Num Fleets Gone Mia:**
      - Who: Prev
      - `value = 1`
  - **Success Text:**
    - \[From.GetNumPlayerFleetsGoneMIA\] fleets have gone Missing In Action so that they can regroup inside friendly territory.
    - **War Begun Num Fleets Gone Mia:**
      - Who: Prev
      - Value: more than 1

## Trigger Conditions

The event can only fire if:

- **The source:**
  - **Any one of:**
    - **War Begun Num Fleets Gone Mia:**
      - Who: Prev
      - Value: more than 0

## Options (1)

1. OK

## Option 1 of 1: OK

Button text key: `OK`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_war_beginning`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
