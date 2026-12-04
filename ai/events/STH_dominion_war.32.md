# The Lie Takes Shape

- **Type:** Event
- **ID:** `STH_dominion_war.32`
- **Listed in:** [Events > STH_dominion_war](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_war&selectedEvent=STH_dominion_war.32](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_war&selectedEvent=STH_dominion_war.32)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_war` (faction: dominion, category: war, 16 events)
- **Title:** The Lie Takes Shape (text key `STH_dominion_war.32.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `dominion_room` ([image](https://www.stnewhorizons.org/pictures/dominion_room.webp))
- **Source file:** `STH_dominion_war_expansion_events.txt`

## Description

The forged Dominion record is nearly ready. The final delivery must withstand Romulan suspicion and survive the scrutiny of the Tal Shiar.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 10000`
      - Leader flag *"garak"* is set
    - **Modifier:**
      - `factor = 500`
      - Leader flag *"benjaminsisko"* is set
  - Remember this globally as target *"pale_moonlight_participant"*

## Options (3)

1. Garak will prepare the final deception.
2. Sisko will take responsibility for the delivery.
3. Trust the diplomatic service.

## Option 1 of 3: Garak will prepare the final deception.

Button text key: `STH_dominion_war.32.garak`

### Shows if

The option is only shown if:

- **Any one of:**
  - **For any owned leader where:**
    - Leader flag *"garak"* is set
  - Target "garak leader" exists

### Effects

- Set country flag *"sth_pale_moonlight_garak"*
- **Enable special project:**
  - Name: STH PALE MOONLIGHT DELIVERY
  - Owner: Root
  - Location: Root.Capital Scope

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 5`

### Flags set

`sth_pale_moonlight_garak`

## Option 2 of 3: Sisko will take responsibility for the delivery.

Button text key: `STH_dominion_war.32.sisko`

### Shows if

The option is only shown if:

- **For any owned leader where:**
  - Leader flag *"benjaminsisko"* is set

### Effects

- Set country flag *"sth_pale_moonlight_sisko"*
- **Enable special project:**
  - Name: STH PALE MOONLIGHT DELIVERY
  - Owner: Root
  - Location: Root.Capital Scope

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`

### Flags set

`sth_pale_moonlight_sisko`

## Option 3 of 3: Trust the diplomatic service.

Button text key: `STH_dominion_war.32.standard`

### Effects

- **Enable special project:**
  - Name: STH PALE MOONLIGHT DELIVERY
  - Owner: Root
  - Location: Root.Capital Scope

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`

## Flags set by this event

`sth_pale_moonlight_garak`, `sth_pale_moonlight_sisko`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
