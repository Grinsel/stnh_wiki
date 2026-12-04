# Extortion Successful

- **Type:** Event
- **ID:** `operation.6255`
- **Listed in:** [Events > operation](https://www.stnewhorizons.org/ai/events/groups/operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=operation&selectedEvent=operation.6255](https://www.stnewhorizons.org/events.html?namespace=operation&selectedEvent=operation.6255)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `operation` (faction: generic, category: misc, 43 events)
- **Title:** Extortion Successful (text key `operation.6255.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_hand_shake` ([image](https://www.stnewhorizons.org/pictures/hand_shake.webp))
- **Source file:** `nemesis_operations_events.txt`

## Description

We have successfully arrived at a mutually beneficial arrangement with our contact in the \[From.target.GetName\]. In exchange for our discretion, we have been granted the promise of certain diplomatic favors in the future.

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `EXCELLENT`

### Effects

- **Locked Random List:**
  - **80:**
    - **Add Favors:**
      - **Target:** event_target:target_country
      - `value = 1`
  - **20:**
    - **Add Favors:**
      - **Target:** event_target:target_country
      - `value = 2`
- **The source -> Spynetwork:**
  - -20 Add Spy Network Level

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - **If the following is true:**
    - **The owner:**
      - **Not:** Country flag *"operation_complete_extort_favors"* is set
  - **Then do:**
    - Destroy Espionage Operation: From

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
