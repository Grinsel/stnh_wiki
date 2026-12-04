# Incoming Message

- **Type:** Event
- **ID:** `STH_andromeda.1050`
- **Listed in:** [Events > STH_andromeda](https://www.stnewhorizons.org/ai/events/groups/sth-andromeda.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_andromeda&selectedEvent=STH_andromeda.1050](https://www.stnewhorizons.org/events.html?namespace=STH_andromeda&selectedEvent=STH_andromeda.1050)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_andromeda` (faction: generic, category: misc, 56 events)
- **Title:** Incoming Message (text key `STH_andromeda.1050.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `extradimensional_room`
- **Source file:** `STH_andromedan_events.txt`

## Description

...behold... the glory... of the Andromedan race ... the last race you will ever see before you are destroyed.

## Trigger Conditions

The event can only fire if:

- **FROM:**
  - Country type is **Extradimensional**

## Options (7)

1. End Transmission.
2. Can there be peace between us?
3. You picked the wrong galaxy to invade!
4. You will be another stain under the boot of \[Root.GetName\].
5. Help us to understand you.
6. You will be assimilated, resistance is futile.
7. The weak shall perish.

## Option 1 of 7: End Transmission.

Button text key: `STH_andromeda.1050.a`

### Effects

- **Response text:** Meet your doom.

## Option 2 of 7: Can there be peace between us?

Button text key: `STH_andromeda.1050.b`

### Shows if

The option is only shown if:

- Has **Pacifist** ethic OR Has **Fanatic Pacifist** ethic

### Effects

- **Response text:** ...peace... no peace... only your destruction.

## Option 3 of 7: You picked the wrong galaxy to invade!

Button text key: `STH_andromeda.1050.c`

### Shows if

The option is only shown if:

- Has **Militarist** ethic OR Has **Fanatic Militarist** ethic OR Has authority type **Machine Intelligence**

### Effects

- **Response text:** Meet your doom.

## Option 4 of 7: You will be another stain under the boot of \[Root.GetName\].

Button text key: `STH_andromeda.1050.d`

### Shows if

The option is only shown if:

- Has **Xenophobe** ethic OR Has **Fanatic Xenophobe** ethic

### Effects

- **Response text:** Your threats are meaningless.

## Option 5 of 7: Help us to understand you.

Button text key: `STH_andromeda.1050.e`

### Shows if

The option is only shown if:

- Has **Xenophile** ethic OR Has **Fanatic Xenophile** ethic
- **None of the following:**
  - **Owner Species:**
    - Has trait **Mechanical**

### Effects

- **Response text:** No understanding, only destruction.

## Option 6 of 7: You will be assimilated, resistance is futile.

Button text key: `STH_andromeda.1050.f`

### Shows if

The option is only shown if:

- Is an Assimilator empire

### Effects

- **Response text:** You shall meet your end.

## Option 7 of 7: The weak shall perish.

Button text key: `STH_andromeda.1050.g`

### Shows if

The option is only shown if:

- Is Undine Empire:

### Effects

- **Response text:** You shall meet your end.

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_custom_diplomacy`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
