# Charismatic Fathers of Profit and Loss

- **Type:** Event
- **ID:** `STH_ferengi_flavour.200`
- **Listed in:** [Events > STH_ferengi_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-ferengi-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_ferengi_flavour&selectedEvent=STH_ferengi_flavour.200](https://www.stnewhorizons.org/events.html?namespace=STH_ferengi_flavour&selectedEvent=STH_ferengi_flavour.200)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_ferengi_flavour` (faction: ferengi, category: misc, 13 events)
- **Title:** Charismatic Fathers of Profit and Loss (text key `STH_ferengi_flavour.200.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_ferenginar` ([image](https://www.stnewhorizons.org/pictures/ferenginar.webp))
- **Source file:** `STH_ferengi_flavour_events.txt`

## Description

\[Root.GetSpeciesName\] religious belief has long been centred around the concepts of Profit and Loss, divine and diabolical in nature respectively. While most choose to express their belief traditionally through business, there are those who take a more proactive approach.

The Charismatic Fathers of Profit and Loss are a religious order based on \[Root.Capital.GetName\] who travel across the \[Root.GetName\] spreading their faith in the market to the masses. A visit from the Charismatic Fathers to a world is often followed by a surge in productivity.

The Charismatic Fathers have selected \[targetPlanet.GetName\] in the \[targetPlanet.Solar_System.GetName\] system as their next target, and request a small donation to cover their travel expenses.

## Trigger Conditions

The event can only fire if:

- Species class is **Humanoid**
- Years passed: more than 40
- **For any owned planet where:**
  - Is not the capital
  - Is a colony
  - Is Under Colonization: **no**
- **Not:** Country flag *"charismatic_fathers_event"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned planet:**
  - **Where:**
    - Is not the capital
    - Is a colony
    - Is Under Colonization: **no**
  - Remember this as target *"targetPlanet"*

## Options (2)

1. Fund the Charismatic Fathers expenses.
2. Extortion!

## Option 1 of 2: Fund the Charismatic Fathers expenses.

Button text key: `STH_ferengi_flavour.200.a`

### Requires

The option can only be picked if:

- Has Latinum: Amount: at least 200

### Effects

- Gain Latinum -200
- ***Behind the scenes:***
  - Set country flag *"charismatic_fathers_event"* (7200 days)
  - **Target "targetPlanet":**
    - **Randomly choose one of:**
      - **75:**
        - **Carrier Event:**
          - Id: STH Ferengi Flavour.201
          - `days = 62`
      - **25:**
        - **Carrier Event:**
          - Id: STH Ferengi Flavour.202
          - `days = 62`

### Flags set

`charismatic_fathers_event`

## Option 2 of 2: Extortion!

Button text key: `STH_ferengi_flavour.200.b`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_five_year_random_pulse_country`

## Flags set by this event

`charismatic_fathers_event`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
