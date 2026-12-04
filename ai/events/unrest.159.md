# Unrest: Hunger Strike on \[target.GetName\]

- **Type:** Event
- **ID:** `unrest.159`
- **Listed in:** [Events > unrest](https://www.stnewhorizons.org/ai/events/groups/unrest.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=unrest&selectedEvent=unrest.159](https://www.stnewhorizons.org/events.html?namespace=unrest&selectedEvent=unrest.159)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `unrest` (faction: generic, category: misc, 13 events)
- **Title:** Unrest: Hunger Strike on \[target.GetName\] (text key `unrest.159.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `target`
- **Picture:** `GFX_evt_burning_settlement` ([image](https://www.stnewhorizons.org/pictures/burning_settlement.webp))
- **Source file:** `unrest_events.txt`

## Description

It would seem that the slaves on \[target.GetName\] have had enough...to eat. Spokespersons have informed us that a large number of slaves will be refusing all intake of food till we abolish slavery planetwide. So far all our attempts to force-feed them have failed. Sadly nutritional deficiencies will be expected to lower their work performance significantly.

## Trigger Conditions

The event can only fire if:

- Has Situation Flag: Slave Revolt
- **None of these:**
  - Has Situation Flag: Slave Hunger Strikes
  - Current Stage: Brewing Troubles
- **The owner:**
  - Is a normal country
- **Target:**
  - The controller exists
  - **The controller:**
    - Is the same as The root scope -> The owner
  - Planet Stability: fewer than 25
  - **Not:** Has Carrier Flag: Recent Unrest Event
  - Has Orbital Bombardment: **no**
  - No ground combat

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set Situation Flag: Random Event Happened
- Set Situation Flag: Slave Hunger Strikes
- **Target:**
  - Set planet flag *"recent_unrest_event"* (360 days)
  - Apply modifier **"Hunger Strike"** for 1800 days

## Options (2)

1. Let them starve.
2. We need to resolve our issues.

## Option 1 of 2: Let them starve.

Button text key: `unrest.159.a`

## Option 2 of 2: We need to resolve our issues.

Button text key: `unrest.159.b`

## After Effects

Executed after the player has picked an option (whichever it is):

- **Tooltip info:**
  - **Target:**
    - Apply modifier **"Hunger Strike"** for 1800 days

## Flags set by this event

`recent_unrest_event`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
