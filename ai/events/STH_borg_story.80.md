# Borg on \[sth_first_contact_ship.GetName\]

- **Type:** Event
- **ID:** `STH_borg_story.80`
- **Listed in:** [Events > STH_borg_story](https://www.stnewhorizons.org/ai/events/groups/sth-borg-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.80](https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.80)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_story` (faction: borg, category: story, 102 events)
- **Title:** Borg on \[sth_first_contact_ship.GetName\] (text key `STH_borg_story.80.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_borgBattle3` ([image](https://www.stnewhorizons.org/pictures/borgBattle3.webp))
- **Source file:** `STH_borg_story_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

A highly armed security team advances on main engineering, observing the twisted organo-metallic corruption of Borg technology taking hold of the once pristine corridors and recoiling in shock and horror at the sight of former crew members now mindless drones serving the collectives whim. As the team reach the main doors of Main Engineering. The first drones spring to life, the fight is short and one sided, as the drones quickly adapt.

The call to fallback rings out, followed by a frantic retreat away from the outstretched assimilation tubercles seeking to claim more lives.

## Description variant 2 of 2

Security crews posted at strategic locations across the ship wait for the dreaded skittering sound that the drones make as they approach, followed by the red shining light that precedes the arrival of the drones. Deck by deck the Borg advance forcing the Starfleet crew back as each new frequency setting on their phaser rifles is quickly adapted to.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Country flag *"first_contact_borg_delayed"* is set
- **Then do:**
  - Set country flag *"first_contact_ship_assim_good"*
- **Otherwise:**
  - Set country flag *"first_contact_ship_assim_bad"*

## Options (2)

1. Retreat!
2. Fall back!

## Option 1 of 2: Retreat!

Button text key: `STH_borg_story.80.a`

### Shows if

The option is only shown if:

- Country flag *"first_contact_cochrane_alive"* is set

### Effects

- Trigger event [STH_borg_story.81](https://www.stnewhorizons.org/ai/events/STH_borg_story.81.md) after 1 days

### Triggers events

- [This is no time to argue about time](https://www.stnewhorizons.org/ai/events/STH_borg_story.81.md) (`STH_borg_story.81`)

## Option 2 of 2: Fall back!

Button text key: `STH_borg_story.80.b`

### Shows if

The option is only shown if:

- Country flag *"first_contact_cochrane_dead"* is set

### Effects

- Trigger event [STH_borg_story.82](https://www.stnewhorizons.org/ai/events/STH_borg_story.82.md) after 1 days

### Triggers events

- [The Borg advance](https://www.stnewhorizons.org/ai/events/STH_borg_story.82.md) (`STH_borg_story.82`)

## Triggered By (1)

Events that fire this event:

- [Borg on \[sth_first_contact_ship.GetName\]](https://www.stnewhorizons.org/ai/events/STH_borg_story.79.md) (`STH_borg_story.79`) - via option 1 "Send a team to confront the Borg."

## Triggers (2)

Events this event fires:

- [This is no time to argue about time](https://www.stnewhorizons.org/ai/events/STH_borg_story.81.md) (`STH_borg_story.81`) - from option 1
- [The Borg advance](https://www.stnewhorizons.org/ai/events/STH_borg_story.82.md) (`STH_borg_story.82`) - from option 2

## Event Chain

Part of a chain of 43 events linked by triggering. Chain start: [Borg Cube Defeated!](https://www.stnewhorizons.org/ai/events/STH_borg_story.62.md) (`STH_borg_story.62`); this event is at depth 12.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Borg Cube Defeated!](https://www.stnewhorizons.org/ai/events/STH_borg_story.62.md) (`STH_borg_story.62`)
- depth 1: [They went back and assimilated Earth](https://www.stnewhorizons.org/ai/events/STH_borg_story.73.md) (`STH_borg_story.73`)
- depth 2: [Borg Invasion successful](https://www.stnewhorizons.org/ai/events/STH_borg_story.112.md) (`STH_borg_story.112`)
- depth 3: [First Contact Failed](https://www.stnewhorizons.org/ai/events/STH_borg_story.107.md) (`STH_borg_story.107`)
- depth 4: [`STH_borg_story.102`](https://www.stnewhorizons.org/ai/events/STH_borg_story.102.md)
- depth 5: [This far, no further!](https://www.stnewhorizons.org/ai/events/STH_borg_story.95.md) (`STH_borg_story.95`)
- depth 6: [Warp speed achieved](https://www.stnewhorizons.org/ai/events/STH_borg_story.91.md) (`STH_borg_story.91`)
- depth 7: [The flight of the Phoenix](https://www.stnewhorizons.org/ai/events/STH_borg_story.90.md) (`STH_borg_story.90`)
- depth 8: [The flight of the Phoenix](https://www.stnewhorizons.org/ai/events/STH_borg_story.89.md) (`STH_borg_story.89`)
- depth 9: [The Interplexing Beacon destroyed](https://www.stnewhorizons.org/ai/events/STH_borg_story.84.md) (`STH_borg_story.84`)
- depth 10: [The outer hull](https://www.stnewhorizons.org/ai/events/STH_borg_story.83.md) (`STH_borg_story.83`)
- depth 11: [The Borg advance](https://www.stnewhorizons.org/ai/events/STH_borg_story.82.md) (`STH_borg_story.82`)
- depth 12: [Borg on \[sth_first_contact_ship.GetName\]](https://www.stnewhorizons.org/ai/events/STH_borg_story.80.md) (`STH_borg_story.80`) <- **this event**

## Flags set by this event

`first_contact_ship_assim_bad`, `first_contact_ship_assim_good`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
