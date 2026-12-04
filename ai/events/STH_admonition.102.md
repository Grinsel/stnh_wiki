# Strange readings from the Romulan Star

- **Type:** Event
- **ID:** `STH_admonition.102`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.102](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.102)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** Strange readings from the Romulan Star (text key `STH_admonition.102.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_romulan_sun` ([image](https://www.stnewhorizons.org/pictures/romulan_sun.webp))
- **Source file:** `STH_admonition_events.txt`

## Description

\[Root.GetRulerTitle\] it is troubling to say but the strange readings from the Primary Star of Romulus have only gotten worse, the outer layers of the sun's corona appear to becoming less and less stable. There are now more leading scientists that are voicing concerns that our stars behaviour is not a passing phase. Calls from the Romulan Astrophysical Academy to dedicate funding to investigate this strange behaviour are increasing, yet still many urge caution and to avoid panicking the masses and disrupting the Romulan order.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - **Pick a random system:**
    - **Where:**
      - Star flag *"romulan_homeworld"* is set
    - **The star system:**
      - Set star flag *"romulus_star_nova_1"*

## Options (2)

1. Divert the funds.
2. This is still nothing to worry about.

## Option 1 of 2: Divert the funds.

Button text key: `STH_admonition.102.a`

### Effects

- **The owner:**
  - Apply modifier **"Very Concerning Events"** for 90 days
  - Large Fixed Energy Cost: **yes**
  - **Add Stored Research:**
    - Type: Physics
    - `amount = -100`
  - Set country flag *"romulus_star_nova_1"*

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 100`

### Flags set

`romulus_star_nova_1`

## Option 2 of 2: This is still nothing to worry about.

Button text key: `STH_admonition.102.b`

## Flags set by this event

`romulus_star_nova_1`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
