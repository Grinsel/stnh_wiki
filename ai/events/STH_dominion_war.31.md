# A Case Must Be Built

- **Type:** Event
- **ID:** `STH_dominion_war.31`
- **Listed in:** [Events > STH_dominion_war](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_war&selectedEvent=STH_dominion_war.31](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_war&selectedEvent=STH_dominion_war.31)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_war` (faction: dominion, category: war, 16 events)
- **Title:** A Case Must Be Built (text key `STH_dominion_war.31.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `dominion_room` ([image](https://www.stnewhorizons.org/pictures/dominion_room.webp))
- **Source file:** `STH_dominion_war_expansion_events.txt`

## Description

The evidence is incomplete, but the operation can continue. Whoever directs the next phase will shape both its chances of success and its moral cost.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 10000`
      - Leader flag *"benjaminsisko"* is set
    - **Modifier:**
      - `factor = 500`
      - Leader flag *"garak"* is set
  - Remember this globally as target *"pale_moonlight_participant"*

## Options (3)

1. Sisko will direct the operation.
2. Bring Garak into the operation.
3. Proceed through conventional intelligence channels.

## Option 1 of 3: Sisko will direct the operation.

Button text key: `STH_dominion_war.31.sisko`

### Shows if

The option is only shown if:

- **For any owned leader where:**
  - Leader flag *"benjaminsisko"* is set

### Effects

- Set country flag *"sth_pale_moonlight_sisko"*
- **Enable special project:**
  - Name: STH PALE MOONLIGHT FORGERY
  - Owner: Root
  - Location: Root.Capital Scope

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 5`

### Flags set

`sth_pale_moonlight_sisko`

## Option 2 of 3: Bring Garak into the operation.

Button text key: `STH_dominion_war.31.garak`

### Shows if

The option is only shown if:

- **Any one of:**
  - **For any owned leader where:**
    - Leader flag *"garak"* is set
  - Target "garak leader" exists

### Effects

- Set country flag *"sth_pale_moonlight_garak"*
- **Enable special project:**
  - Name: STH PALE MOONLIGHT FORGERY
  - Owner: Root
  - Location: Root.Capital Scope

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`

### Flags set

`sth_pale_moonlight_garak`

## Option 3 of 3: Proceed through conventional intelligence channels.

Button text key: `STH_dominion_war.31.standard`

### Effects

- **Enable special project:**
  - Name: STH PALE MOONLIGHT FORGERY
  - Owner: Root
  - Location: Root.Capital Scope

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`

## Flags set by this event

`sth_pale_moonlight_garak`, `sth_pale_moonlight_sisko`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
