# STH_klingon_houses.1000

- **Type:** Event
- **ID:** `STH_klingon_houses.1000`
- **Listed in:** [Events > STH_klingon_houses](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-houses.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_houses&selectedEvent=STH_klingon_houses.1000](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_houses&selectedEvent=STH_klingon_houses.1000)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_houses` (faction: klingon, category: misc, 88 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_klingon_houses.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"klingon_empire"* is set
- FROM exists
- **FROM:**
  - Is a normal country

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"no_klingon_houses"*
- **For every country:**
  - **Where:**
    - Country type is **Great House**
  - Destroy country: yes

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_becoming_subject`
- `on_country_destroyed`

## Flags set by this event

`no_klingon_houses`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
