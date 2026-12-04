# The Price of Order

- **Type:** Event
- **ID:** `STH_cardassian_flavour.9500`
- **Listed in:** [Events > STH_cardassian_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-cardassian-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_cardassian_flavour&selectedEvent=STH_cardassian_flavour.9500](https://www.stnewhorizons.org/events.html?namespace=STH_cardassian_flavour&selectedEvent=STH_cardassian_flavour.9500)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_cardassian_flavour` (faction: cardassian, category: misc, 22 events)
- **Title:** The Price of Order (text key `STH_cardassian_flavour.9500.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Location scope:** `root.capital_scope`
- **Picture:** `cardassian_room` ([image](https://www.stnewhorizons.org/pictures/cardassian_room.webp))
- **Source file:** `STH_cardassian_flavour_events.txt`

## Description

Central Command reports mounting requisitions, unrest and a weakening belief that the Union can maintain order in the territories under its control. The conflict with \[From.GetName\] is becoming a test of Cardassian resolve.

## Trigger Conditions

The event can only fire if:

- Country flag *"cardassian_union"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Apply modifier **"Union War Strain"** for 720 days

## Options (2)

1. The Union will endure whatever is required.
2. Explore a settlement that preserves order.

## Option 1 of 2: The Union will endure whatever is required.

Button text key: `STH_cardassian_flavour.9500.a`

### Effects

- Apply modifier **"Hardline War Posture"** for 720 days
- **Random Situation:**
  - **Where:**
    - Is Situation Type: War at a Crossroads
  - +8 Add Situation Progress

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 60`

## Option 2 of 2: Explore a settlement that preserves order.

Button text key: `STH_cardassian_flavour.9500.b`

### Effects

- Apply modifier **"Neutral Mediation"** for 720 days
- **Random Situation:**
  - **Where:**
    - Is Situation Type: War at a Crossroads
  - -16 Add Situation Progress

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 40`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
