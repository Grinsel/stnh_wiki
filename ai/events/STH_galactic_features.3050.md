# Shore Leave

- **Type:** Event
- **ID:** `STH_galactic_features.3050`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3050](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3050)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** Shore Leave (text key `STH_galactic_features.3050.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_risa` ([image](https://www.stnewhorizons.org/pictures/risa_paradise.webp))
- **Source file:** `STH_galactic_features_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

The pleasure planet of Risa offers a gloriously warm climate, tropical beaches and a host population that will do everything in their power to make a stay on Risa perfect. After a long tour of duty this would be the perfect chance to rest and relax for a leader and crew. What better way to spend a number of acrude vacation days and what better way to spend it then on Risa.

After all, as the Risians say 'All that is ours is yours'...

## Description variant 2 of 2

The oppertunity for a chance to send a fleet on shore leave to the planet \[holiday_planet.GetName\] has come up, providing some long overdue rest and relaxation for one of our hardworking officers and their crew. Why pass up a chance to rest when you never know what the next mission will bring.

## Trigger Conditions

The event can only fire if:

- Is player-controlled
- Is not an Assimilator
- Is Undine Empire: **no**
- Is Robot Empire: **no**
- **For any owned planet where:**
  - **Any one of:**
    - **The planet:**
      - Has Carrier Flag: Risa Pleasureworld
    - Has building **Resort Location**
    - Has active modifier **Resort World**
  - **None of the following:**
    - **The planet:**
      - Has Carrier Flag: Planet Shoreleave Cooldown

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned planet:**
  - **Where:**
    - **Any one of:**
      - **The planet:**
        - Has Carrier Flag: Risa Pleasureworld
      - Has building **Resort Location**
      - Has active modifier **Resort World**
    - **None of the following:**
      - **The planet:**
        - Has Carrier Flag: Planet Shoreleave Cooldown
  - Remember this as target *"holiday_planet"*
  - **The planet:**
    - Set planet flag *"holiday_planet"* (5 days)
  - **The planet:**
    - Set planet flag *"planet_shoreleave_cooldown"* (2000 days)

## Options (2)

1. Authorise Shore Leave.
2. Deny Shore Leave.

## Option 1 of 2: Authorise Shore Leave.

Button text key: `STH_galactic_features.3050.a`

**Tooltip:** *Granting Shore leave will potentially provide a short term bonus to your leader, a leader can only go on shore leave every 5 years and a planet can only host a crew every 400 days.* (key `STH_galactic_features.3050.a.tooltip`)

### Effects

- Tiny Fixed Influence Cost: **yes**
- **Enable special project:**
  - Name: Shore Leave for a Scientist
  - Location: Event Target:Holiday Planet
- **Enable special project:**
  - Name: Shore Leave for an Admiral
  - Location: Event Target:Holiday Planet
- **Enable special project:**
  - Name: Shore Leave for a General
  - Location: Event Target:Holiday Planet

## Option 2 of 2: Deny Shore Leave.

Button text key: `STH_galactic_features.3050.b`

### Effects

- **Target "holiday planet":**
  - Remove planet flag *"planet_shoreleave_cooldown"*

## Triggered By (1)

Events that fire this event:

- [`STH_galactic_features.3054`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3054.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_galactic_features.3053`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3053.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_galactic_features.3053`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3053.md)
- depth 1: [`STH_galactic_features.3054`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3054.md)
- depth 2: [Shore Leave](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3050.md) (`STH_galactic_features.3050`) <- **this event**
- depth 2: [Shore Leave](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3056.md) (`STH_galactic_features.3056`)

## Flags set by this event

`holiday_planet`, `planet_shoreleave_cooldown`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
