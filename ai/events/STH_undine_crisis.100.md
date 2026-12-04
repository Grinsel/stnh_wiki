# INCOMING TRANSMISSION

- **Type:** Event
- **ID:** `STH_undine_crisis.100`
- **Listed in:** [Events > STH_undine_crisis](https://www.stnewhorizons.org/ai/events/groups/sth-undine-crisis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_undine_crisis&selectedEvent=STH_undine_crisis.100](https://www.stnewhorizons.org/events.html?namespace=STH_undine_crisis&selectedEvent=STH_undine_crisis.100)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_undine_crisis` (faction: species_8472, category: crisis, 17 events)
- **Title:** INCOMING TRANSMISSION (text key `STH_undine_crisis.100.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `undine_room` ([image](https://www.stnewhorizons.org/pictures/undine_room.webp))
- **Source file:** `STH_undine_crisis.txt`

## Description

The weak shall perish!

## Trigger Conditions

The event can only fire if:

- **FROM:**
  - Country type is **Sth Undine**
- **Not:** Country flag *"meet_the_undine"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"undine_crisis_underway"*
- Set country flag *"meet_the_undine"*

## Options (4)

1. State your identity.
2. Who are you?
3. End transmission.
4. End transmission.

## Option 1 of 4: State your identity.

Button text key: `STH_undine_crisis.100.a`

### Shows if

The option is only shown if:

- Is Borg Empire: **yes**

### Effects

- **Response text:** We are Undine. You have invaded our realm, damaged our space. You must be purged.
- *Dialog only - no gameplay effects*

## Option 2 of 4: Who are you?

Button text key: `STH_undine_crisis.100.b`

### Shows if

The option is only shown if:

- Is Borg Empire: **no**

### Effects

- **Response text:** We are Undine, and your realm must be purged.
- *Dialog only - no gameplay effects*

## Option 3 of 4: End transmission.

Button text key: `STH_undine_crisis.100.c`

### Shows if

The option is only shown if:

- Is Borg Empire: **yes**

## Option 4 of 4: End transmission.

Button text key: `STH_undine_crisis.100.d`

### Shows if

The option is only shown if:

- Is Borg Empire: **no**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_first_contact`

## Flags set by this event

`meet_the_undine`, `undine_crisis_underway`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
