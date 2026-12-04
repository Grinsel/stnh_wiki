# STH_faction_events.10

- **Type:** Event
- **ID:** `STH_faction_events.10`
- **Listed in:** [Events > STH_faction_events](https://www.stnewhorizons.org/ai/events/groups/sth-faction-events.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_faction_events&selectedEvent=STH_faction_events.10](https://www.stnewhorizons.org/events.html?namespace=STH_faction_events&selectedEvent=STH_faction_events.10)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_faction_events` (faction: generic, category: misc, 1 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_faction_events.txt`

## Trigger Conditions

The event can only fire if:

- **Any one of:**
  - Has valid civic: **Ruthless Competition**
  - Has valid civic: **Criminal Heritage**
  - Has valid civic: **Slaver Guilds**
  - Has valid civic: **Ritualised Greed**
  - Has valid civic: **Information Brokers**
  - Has valid civic: **Bandits**
  - Has valid civic: **Bounty Hunters**
- **The source:**
  - **None of these:**
    - Has valid civic: **Ruthless Competition**
    - Has valid civic: **Criminal Heritage**
    - Has valid civic: **Slaver Guilds**
    - Has valid civic: **Ritualised Greed**
    - Has valid civic: **Information Brokers**
    - Has valid civic: **Bandits**
    - Has valid civic: **Bounty Hunters**
    - Has valid civic: **Opportunistic Traders**
    - Has valid civic: **Corporate Dominion**
    - Has valid civic: **Exiles from Paradise**
    - Has valid civic: **Tech Bandits**
    - Has valid civic: **Shadow Council**
    - Has valid civic: **Ethical Trading**
    - Country flag *"nyberrite_alliance"* is set
    - Has valid civic: **Warrior Bandits**
    - Country flag *"undine_vanguard"* is set
    - Country flag *"the_borg_collective"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"greed_country"*
- **The source:**
  - Apply opinion modifier *"triggered_anti_greed"* towards Target "greed country"

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_post_communications_established`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
