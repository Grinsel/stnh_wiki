# Gomtuu defeated

- **Type:** Event
- **ID:** `STH_undine_story.2006`
- **Listed in:** [Events > STH_undine_story](https://www.stnewhorizons.org/ai/events/groups/sth-undine-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.2006](https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.2006)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_undine_story` (faction: species_8472, category: story, 66 events)
- **Title:** Gomtuu defeated (text key `STH_undine_story.2006.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_exploding_ship` ([image](https://www.stnewhorizons.org/pictures/exploding_ship.webp))
- **Source file:** `STH_undine_story_events.txt`

## Description

The creature put up a worthy fight, but finally sucummed to the power of our forces. As its lights begin to fade our powerful telepaths search its mind for hidden powers and technologies.

We have the chance to pull one new tech from its mind before it passes. What shall it be?

## Trigger Conditions

The event can only fire if:

- Country flag *"undine_vanguard"* is set
- **From:**
  - Country flag *"undine_gomtuu_country"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"undine_defeated_gomtuu"*

## Options (5)

1. Powerful Tech for our armies.
2. The power to spread our infestation far and wide.
3. A powerful planet killing device.
4. Take relic from the creatures hull.
5. A powerful infestation ship.

## Option 1 of 5: Powerful Tech for our armies.

Button text key: `STH_undine_story.2006.a`

### Shows if

The option is only shown if:

- **The owner:**
  - **Not:** Has researched **Undine Infiltration Army**

### Effects

- **The owner:**
  - **Large Scaling Research Reward:**
    - Research Type: Engineering Research
- **Give Technology:**
  - Tech: Undine Infiltration Army
  - Message: **yes**
- Set country flag *"undine_gomtuu_complete"*

### Flags set

`undine_gomtuu_complete`

## Option 2 of 5: The power to spread our infestation far and wide.

Button text key: `STH_undine_story.2006.b`

### Shows if

The option is only shown if:

- **The owner:**
  - **Not:** Has researched **Undine Biological Infestation**

### Effects

- **The owner:**
  - **Large Scaling Research Reward:**
    - Research Type: Physics Research
- **Give Technology:**
  - Tech: Undine Biological Infestation
  - Message: **yes**
- Set country flag *"undine_gomtuu_complete"*

### Flags set

`undine_gomtuu_complete`

## Option 3 of 5: A powerful planet killing device.

Button text key: `STH_undine_story.2006.c`

### Shows if

The option is only shown if:

- **The owner:**
  - **Not:** Has researched **Undine Planet Killer**

### Effects

- **The owner:**
  - **Large Scaling Research Reward:**
    - Research Type: Engineering Research
- **Give Technology:**
  - Tech: Undine Planet Killer
  - Message: **yes**
- **Give Technology:**
  - Tech: Planet Ravager
  - Message: **yes**
- Set country flag *"undine_gomtuu_complete"*

### Flags set

`undine_gomtuu_complete`

## Option 4 of 5: Take relic from the creatures hull.

Button text key: `STH_undine_story.2006.e`

### Shows if

The option is only shown if:

- **The owner:**
  - **Not:** Has researched **The Mutating Death**

### Effects

- **The owner:**
  - **Large Scaling Research Reward:**
    - Research Type: Engineering Research
- **Give Technology:**
  - Tech: The Mutating Death
  - Message: **yes**
- **Give Technology:**
  - Tech: Undine Biological Infestation
  - Message: **yes**
- Set country flag *"undine_gomtuu_complete"*

### Flags set

`undine_gomtuu_complete`

## Option 5 of 5: A powerful infestation ship.

Button text key: `STH_undine_story.2006.d`

### Effects

- Small Economy Bundle: **yes**
- **Medium Scaling Research Reward:**
  - Research Type: Engineering Research
- Add Relic: Gomtuu
- Set country flag *"undine_gomtuu_complete"*

### Flags set

`undine_gomtuu_complete`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_destroyed_perp`

## Triggered By (1)

Events that fire this event:

- [Victory](https://www.stnewhorizons.org/ai/events/STH_undine_story.24.md) (`STH_undine_story.24`) - via option 1 "Send in the investigating units."

## Event Chain

Part of a chain of 65 events linked by triggering. Chain start: [Time to put the Bajoran's to Work](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.3.md) (`STH_occupation_situation.3`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Time to put the Bajoran's to Work](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.3.md) (`STH_occupation_situation.3`)
- depth 1: [A Prefect for Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.11.md) (`STH_occupation_situation.11`)
- depth 2: [Bajor belongs to us](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.7.md) (`STH_occupation_situation.7`)
- depth 3: [`STH_war.9971`](https://www.stnewhorizons.org/ai/events/STH_war.9971.md)
- depth 4: [Victory](https://www.stnewhorizons.org/ai/events/STH_undine_story.24.md) (`STH_undine_story.24`)
- depth 5: [Gomtuu defeated](https://www.stnewhorizons.org/ai/events/STH_undine_story.2006.md) (`STH_undine_story.2006`) <- **this event**

## Flags set by this event

`undine_defeated_gomtuu`, `undine_gomtuu_complete`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
