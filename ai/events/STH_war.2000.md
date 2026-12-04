# War Intel Received

- **Type:** Event
- **ID:** `STH_war.2000`
- **Listed in:** [Events > STH_war](https://www.stnewhorizons.org/ai/events/groups/sth-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.2000](https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.2000)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war` (faction: generic, category: war, 79 events)
- **Title:** War Intel Received (text key `STH_war.2000.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_spaceBattle1` ([image](https://www.stnewhorizons.org/pictures/spaceBattle1.webp))
- **Source file:** `STH_war_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

On the outbreak of war with \[From.GetName\] our intelligence operatives and scouts have produced a rough map of our enemies territory in order to help coordinate our war efforts.

This map will help us coordinate our efforts in the war.

**Condition** (this text is used if):

- Is not an Assimilator

## Description variant 2 of 2

Assimilation protocols have produced intelligence reports against our enemy designated \[From.GetName\]. Detailed reports on territory have been produced to expedite cultural assimilation of this species.

**Condition** (this text is used if):

- Is an Assimilator empire

## Trigger Conditions

The event can only fire if:

- **The source:**
  - **None of these:**
    - Country type is **Pirate**
    - Is Minor Country: **yes**
    - Country type is **Great House**
    - Country flag *"undine_vanguard"* is set
    - Country flag *"the_borg_collective"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Remember this as target *"war_country_2"*
- Remember this as target *"war_country_1"*
- **Every System Within Border:**
  - **Where:**
    - Is owned by Target "war country 1"
  - **Target "war country 2":**
    - Set Visited: Prev
- **The source:**
  - **Every System Within Border:**
    - **Where:**
      - Is owned by The source
    - **The root scope -> The owner:**
      - Set Visited: Prev

## Options (2)

1. Battle Stations.
2. Resistance is Futile

## Option 1 of 2: Battle Stations.

Button text key: `STH_war.2000.a`

### Shows if

The option is only shown if:

- Is not an Assimilator

## Option 2 of 2: Resistance is Futile

Button text key: `STH_war.2000.b`

### Shows if

The option is only shown if:

- Is an Assimilator empire

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_entering_war`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
