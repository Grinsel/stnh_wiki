# Cave Paintings!

- **Type:** Event
- **ID:** `fircon.1271`
- **Listed in:** [Events > fircon](https://www.stnewhorizons.org/ai/events/groups/fircon.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=fircon&selectedEvent=fircon.1271](https://www.stnewhorizons.org/events.html?namespace=fircon&selectedEvent=fircon.1271)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `fircon` (faction: generic, category: misc, 18 events)
- **Title:** Cave Paintings! (text key `fircon.1271.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:pre_ftl_planet`
- **Picture:** `GFX_evt_alien_cavemen` ([image](https://www.stnewhorizons.org/pictures/alien_cavemen.webp))
- **Source file:** `first_contact_dlc_events.txt`

## Description

As the inhabitants of \[From.Owner.Capital.GetName\] continue to create crude, artistic representations in their communal living spaces, we have noticed some images have begun to look like us.

It now seems likely that our efforts on the planet have attracted notice.

## Trigger Conditions

The event can only fire if:

- Target "pre ftl planet" exists
- Target "pre ftl species" exists
- Target "pre ftl country" exists
- **Not:** Country flag *"fircon_1270_fired"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"fircon_1270_fired"* (1800 days)
- Set country flag *"society_insights"*
- **Set Predictive Observation Insight:**
  - +10 VALUE
- Set Observation Events Locked: **yes**
- Remember this as target *"observation_post_owner"*

## Options (3)

1. They have captured our likeness. Fascinating!
2. Their scribbles insult us. Remove them!
3. We have contaminated their culture. Take more care in future.

## Option 1 of 3: They have captured our likeness. Fascinating!

Button text key: `fircon.1271.a`

### Effects

- **Add Observation Insight Effect:**
  - +10 VALUE
  - OUTPOST: Event Target:Pre Ftl Planet.Observation Outpost
- ***Behind the scenes:***
  - **Target "pre ftl country":**
    - **Random Situation:**
      - **Where:**
        - Is Situation Type: Technological Progression
      - Remove Situation Flag: Has Ongoing Observation Event Chain

## Option 2 of 3: Their scribbles insult us. Remove them!

Button text key: `fircon.1271.b`

### Shows if

The option is only shown if:

- Is Xenophobe

### Effects

- Apply modifier **"Protect our Image"** for 720 days
- **Observation Breach Effect:**
  - RESOLUTION: Non-Interference Act
- ***Behind the scenes:***
  - **Target "pre ftl country":**
    - **Random Situation:**
      - **Where:**
        - Is Situation Type: Technological Progression
      - Remove Situation Flag: Has Ongoing Observation Event Chain

## Option 3 of 3: We have contaminated their culture. Take more care in future.

Button text key: `fircon.1271.c`

### Shows if

The option is only shown if:

- Is Xenophile

### Effects

- **Gain monthly resources (scaled):**
  - Resource: Unity
  - `value = 6`
  - `min = 100`
  - `max = 500`
- **Observation Breach Effect:**
  - RESOLUTION: Non-Interference Act
- ***Behind the scenes:***
  - **Target "pre ftl country":**
    - **Random Situation:**
      - **Where:**
        - Is Situation Type: Technological Progression
      - Remove Situation Flag: Has Ongoing Observation Event Chain

## After Effects

Executed after the player has picked an option (whichever it is):

- Set Observation Events Unlocked: **yes**

## Triggered By (1)

Events that fire this event:

- [`fircon.1270`](https://www.stnewhorizons.org/ai/events/fircon.1270.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`fircon.1270`](https://www.stnewhorizons.org/ai/events/fircon.1270.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`fircon.1270`](https://www.stnewhorizons.org/ai/events/fircon.1270.md)
- depth 1: [Cave Paintings!](https://www.stnewhorizons.org/ai/events/fircon.1271.md) (`fircon.1271`) <- **this event**

## Flags set by this event

`fircon_1270_fired`, `society_insights`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
