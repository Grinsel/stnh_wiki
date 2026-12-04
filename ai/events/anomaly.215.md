# Cornucopicturesque

- **Type:** Event
- **ID:** `anomaly.215`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.215](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.215)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Cornucopicturesque (text key `anomaly.215.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_big_landing_ship` ([image](https://www.stnewhorizons.org/pictures/big_landing_ship.webp))
- **Source file:** `anomaly_events_3.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

\[From.From.GetName\]'s surface is dotted with irregular patches of intense greenery.

Science Officer \[Root.GetLeaderName\] is not yet ready to explain the mechanics behind the soil's localized hyperfertility, but asserts that much of the native flora is suitable for \[Root.Owner.GetSpeciesAdj\] consumption with only minimal processing needed.

**Condition** (this text is used if):

- **Hidden:Owner:**
  - **Not:** Has civic **Rogue Servitor**

## Description variant 2 of 2

\[From.From.GetName\]'s surface is dotted with irregular patches of intense greenery.

Science Officer \[Root.GetLeaderName\] is not yet ready to explain the mechanics behind the soil's localized hyperfertility, but asserts that much of the native flora is suitable for \[Root.Owner.GetSpeciesAdj\] Bio-Trophy consumption with only minimal processing needed.

**Condition** (this text is used if):

- **Hidden:Owner:**
  - Has civic **Rogue Servitor**

## Options (1)

1. Fantastic.

## Option 1 of 1: Fantastic.

Button text key: `FANTASTIC`

### Effects

- **The source:**
  - ***Behind the scenes:***
    - Apply modifier **"Cornucopia"** for -1 days
  - Add deposit: **Hyperfertile Valley**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
