# An invitation to join the peace summit at Babel One

- **Type:** Event
- **ID:** `STH_babel.11`
- **Listed in:** [Events > STH_babel](https://www.stnewhorizons.org/ai/events/groups/sth-babel.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_babel&selectedEvent=STH_babel.11](https://www.stnewhorizons.org/events.html?namespace=STH_babel&selectedEvent=STH_babel.11)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_babel` (faction: generic, category: misc, 16 events)
- **Title:** An invitation to join the peace summit at Babel One (text key `STH_babel.11.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_heroDiplomacy1` ([image](https://www.stnewhorizons.org/pictures/heroDiplomacy1.webp))
- **Source file:** `STH_federation_babel_events.txt`

## Description

After many years of conflict and tension, diplomats from the nearby Alpha and Beta quadrant powers have arranged a peace summit at a location codenamed 'Babel One' to chart a course for the future.

Representatives from Earth, Tellar Prime, Andoria and Vulcan will be in attendance.

A military escort should carry our top diplomats to this conference which could change the course of galactic diplomacy in this region of space and result in each race working more closely together.

## Trigger Conditions

The event can only fire if:

- Is Tng Era: **no**
- **Not:** Country flag *"babel_conf_begun"* is set
- **For any country where:**
  - Country flag *"united_earth"* is set
  - **None of these:**
    - Is at war with Target "andorian empire"
    - Is at war with Target "vulcan high command"
    - Is at war with Target "tellarian technocracy"
- **For any country where:**
  - Country flag *"andorian_empire"* is set
  - **None of these:**
    - Is at war with Target "united earth"
    - Is at war with Target "vulcan high command"
    - Is at war with Target "tellarian technocracy"
- **For any country where:**
  - Is a Vulcan story empire
  - **None of these:**
    - Is at war with Target "united earth"
    - Is at war with Target "andorian empire"
    - Is at war with Target "tellarian technocracy"
- **For any country where:**
  - Country flag *"tellarian_technocracy"* is set
  - **None of these:**
    - Is at war with Target "united earth"
    - Is at war with Target "andorian empire"
    - Is at war with Target "vulcan high command"

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Babel
  - Remember this as target *"babelLocation"*

## Options (5)

1. Understood. A chance for lasting peace.
2. Understood. A chance for lasting peace.
3. Now is not the time.
4. Our flagship shall show our belief in peace.
5. This is not in our interests.

## Option 1 of 5: Understood. A chance for lasting peace.

Button text key: `STH_babel.11.a`

### Shows if

The option is only shown if:

- Is player-controlled

### Effects

- **Enable special project:**
  - Name: Babel One Conference
  - Owner: Root
  - Location: Event Target:BabelLocation
- Set country flag *"babel_conf_begun"*

### Flags set

`babel_conf_begun`

## Option 2 of 5: Understood. A chance for lasting peace.

Button text key: `STH_babel.11.a`

### Shows if

The option is only shown if:

- Is AI-controlled

### Effects

- Trigger event [STH_babel.30](https://www.stnewhorizons.org/ai/events/STH_babel.30.md) after 10 days
- Set global flag *"sth_ai_ufp"*
- Set country flag *"babel_conf_begun"*

### Triggers events

- [`STH_babel.30`](https://www.stnewhorizons.org/ai/events/STH_babel.30.md)

### Flags set

`babel_conf_begun`, `sth_ai_ufp`

## Option 3 of 5: Now is not the time.

Button text key: `STH_babel.11.b`

### Effects

- **The owner:**
  - Large Fixed Influence Reward: **yes**

## Option 4 of 5: Our flagship shall show our belief in peace.

Button text key: `STH_babel.11.c`

### Shows if

The option is only shown if:

- Is player-controlled
- **For any owned leader where:**
  - Is Heroic Leader: OR Leader flag *"sthero"* is set

### Effects

- **Enable special project:**
  - Name: Babel One Conference
  - Owner: Root
  - Location: Event Target:BabelLocation
- **Enable special project:**
  - Name: Babel One Conference
  - Owner: Root
  - Location: Event Target:BabelLocation
- **Enable special project:**
  - Name: Babel One Conference
  - Owner: Root
  - Location: Event Target:BabelLocation
- **Enable special project:**
  - Name: Babel One Conference
  - Owner: Root
  - Location: Event Target:BabelLocation
- Set country flag *"babel_conf_begun"*

### Flags set

`babel_conf_begun`

## Option 5 of 5: This is not in our interests.

Button text key: `STH_babel.11.d`

### Effects

- Set country flag *"babel_conf_begun"*

### Flags set

`babel_conf_begun`

## Triggered By (3)

Events that fire this event:

- [`STH_babel.1`](https://www.stnewhorizons.org/ai/events/STH_babel.1.md) - via its own effects (not a specific option)
- [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/sth_start.102.md) (`sth_start.102`) - via option 1 "Ensure the formation of the UFP."
- [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`) - via option 13 "Canon Mode - OFF."

## Triggers (1)

Events this event fires:

- [`STH_babel.30`](https://www.stnewhorizons.org/ai/events/STH_babel.30.md) - from option 2

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 10.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [USS Titan NCC-1777 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) (`STH_shipyards.528`)
- depth 5: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`)
- depth 6: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`)
- depth 7: [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`)
- depth 8: [Advance Diplomacy Menu](https://www.stnewhorizons.org/ai/events/STH_policy.999.md) (`STH_policy.999`)
- depth 9: [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`)
- depth 10: [An invitation to join the peace summit at Babel One](https://www.stnewhorizons.org/ai/events/STH_babel.11.md) (`STH_babel.11`) <- **this event**

## Flags set by this event

`babel_conf_begun`, `sth_ai_ufp`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
